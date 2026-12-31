import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { profile, projects, selectedProjects, categories, awards, profileAnswers, resume, timeline, foundations } from '../content/portfolio.mjs';
import { validateContent } from '../scripts/validate.mjs';
import { escape, projectPage, recognitionPage, resumePage } from '../scripts/components.mjs';

const content = { profile, projects, categories, awards, profileAnswers };
test('invalid content fails the build rather than creating broken or unsafe pages', () => {
  assert.doesNotThrow(() => validateContent(content));
  const invalid = (patch) => ({ ...content, projects: [{ ...projects[0], ...patch }] });
  assert.throws(() => validateContent(invalid({ id: '../private' })), /Invalid/);
  assert.throws(() => validateContent({ ...content, projects: [projects[0], projects[0]] }), /duplicate/);
  assert.throws(() => validateContent(invalid({ category: 'unknown' })), /Unknown/);
  assert.throws(() => validateContent(invalid({ challenge: '' })), /missing challenge/);
  assert.throws(() => validateContent(invalid({ links: [{ url: 'javascript:alert(1)' }] })), /HTTPS/);
  assert.throws(() => validateContent(invalid({ summary: 'INTERNAL_BASE_URL is private configuration' })), /internal/);
  assert.throws(() => validateContent({ ...content, awards: [{ ...awards[0], photo: '/assets/award.jpg', photoAlt: '' }] }), /alt text/);
  assert.throws(() => validateContent({ ...content, awards: [{ ...awards[0], source: 'javascript:alert(1)' }] }), /HTTPS/);
  assert.throws(() => validateContent({ ...content, profileAnswers: [{ ...profileAnswers[0], answer: '' }] }), /question, answer, and source/);
  assert.throws(() => validateContent({ ...content, profileAnswers: [{ ...profileAnswers[0], links: [{ url: 'javascript:alert(1)' }] }] }), /HTTPS/);
});

test('published pages have connected identity metadata, canonical URLs, and permitted JSON-LD hashes', async () => {
  const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  const headers = await readFile(new URL('../public/_headers', import.meta.url), 'utf8');
  assert.ok(sitemap.includes(`${profile.url}/profile/`));
  assert.ok(!sitemap.includes('/404.html'));
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.equal(new Set(urls).size, urls.length);
  for (const url of urls) {
    const path = new URL(url).pathname;
    const html = await readFile(new URL(`../public${path}index.html`, import.meta.url), 'utf8');
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`), url);
    assert.ok(html.includes('<meta name="robots" content="index, follow, max-image-preview:large">'), url);
    const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(raw, `Missing structured data: ${url}`);
    const data = JSON.parse(raw);
    assert.equal(data['@context'], 'https://schema.org');
    const person = data['@graph'].find(node => node['@type'] === 'Person');
    const website = data['@graph'].find(node => node['@type'] === 'WebSite');
    const page = data['@graph'].find(node => ['WebPage', 'ProfilePage'].includes(node['@type']));
    assert.equal(person.name, profile.fullName);
    assert.deepEqual(person.sameAs, [profile.linkedin, profile.github]);
    assert.equal(page.url, url);
    assert.equal(page['@id'], `${url}#webpage`);
    assert.equal(page.about['@id'], person['@id']);
    assert.equal(page.isPartOf['@id'], website['@id']);
    assert.ok(html.includes(`<title>${escape(page.name)}</title>`));
    assert.ok(html.includes(`<meta property="og:title" content="${escape(page.name)}">`));
    assert.ok(html.includes(`<meta name="twitter:description" content="${escape(page.description)}">`));
    if (path === '/' || path === '/profile/') {
      assert.equal(page['@type'], 'ProfilePage');
      assert.equal(page.mainEntity['@id'], person['@id']);
    }
    const hash = createHash('sha256').update(raw).digest('base64');
    assert.ok(headers.includes(`'sha256-${hash}'`), `JSON-LD blocked by CSP: ${url}`);
  }
  const missing = await readFile(new URL('../public/404.html', import.meta.url), 'utf8');
  assert.ok(missing.includes('content="noindex, follow"'));
});

test('answer content and the optional source index expose real sources without restricting crawlers', async () => {
  const html = await readFile(new URL('../public/profile/index.html', import.meta.url), 'utf8');
  const index = await readFile(new URL('../public/llms.txt', import.meta.url), 'utf8');
  const robots = await readFile(new URL('../public/robots.txt', import.meta.url), 'utf8');
  assert.match(robots, /User-agent: \*\nAllow: \//);
  assert.ok(!/^Disallow:|GPTBot|OAI-SearchBot/m.test(robots), 'Keep the existing wildcard crawler policy unchanged');
  assert.ok(robots.includes(`Sitemap: ${profile.url}/sitemap.xml`));
  for (const answer of profileAnswers) {
    assert.ok(html.includes(`<h2>${escape(answer.question)}</h2>`));
    assert.ok(html.includes(`<p>${escape(answer.answer)}</p>`));
    for (const link of answer.links) {
      const href = link.url.startsWith(`${profile.url}/`) ? link.url.slice(profile.url.length) : link.url;
      assert.ok(html.includes(`href="${escape(href)}"`));
      if (!link.url.startsWith(profile.url)) assert.ok(index.includes(`](${link.url})`));
    }
  }
  for (const match of index.matchAll(/\]\((https:\/\/[^)]+)\)/g)) {
    if (!match[1].startsWith(profile.url)) continue;
    const path = new URL(match[1]).pathname;
    await readFile(new URL(`../public${path}index.html`, import.meta.url));
  }
});

test('editorial input is escaped and absent evidence does not become a fake link', () => {
  assert.equal(escape('<img src=x onerror="bad()">'), '&lt;img src=x onerror=&quot;bad()&quot;&gt;');
  const html = projectPage({ ...projects[0], title: '<script>bad()</script>', links: [] });
  assert.ok(html.includes('&lt;script&gt;bad()&lt;/script&gt;'));
  assert.ok(html.includes('Happy to talk through this project.'));
  assert.ok(!html.includes('No public repository'));
  assert.ok(!html.includes('<script>bad()'));
});

test('recognition uses supplied evidence without empty photo boxes and the resume omits phone contact', async () => {
  const html = recognitionPage();
  assert.ok(!html.includes('media-placeholder'));
  for (const award of awards.filter(award => award.photo)) {
    assert.ok(html.includes(award.photo));
    assert.ok(html.includes(escape(award.source)));
    const image = await readFile(new URL(`../public${award.photo}`, import.meta.url));
    assert.equal(image.subarray(8, 12).toString(), 'WEBP');
  }
  assert.ok(!resumePage().includes('tel:'));
  assert.ok(resumePage().includes('ABB Volleyball Championship: winner, team captain, Player of the Series.'));
});

test('build emits real resume bytes, complete case studies and a route sitemap', async () => {
  const pdf = await readFile(new URL('../public/assets/Hashir-Nihal-Resume.pdf', import.meta.url));
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  assert.ok(pdf.length > 3000, 'Resume must contain actual content');
  assert.match(pdf.toString('latin1'), /\/Type \/Pages[\s\S]*?\/Count 2\b/, 'Resume must fit the intended two pages');
  const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  for (const project of projects) {
    assert.ok(sitemap.includes(`/projects/${project.id}/`));
    const html = await readFile(new URL(`../public/projects/${project.id}/index.html`, import.meta.url), 'utf8');
    assert.ok(html.includes(escape(project.summary)));
    if (selectedProjects.includes(project)) assert.ok(html.includes(escape(project.outcome)));
    assert.ok(!html.includes('tel:'));
  }
});

test('the readable two-page PDF matches the site identity, career dates and resume content', async () => {
  const bytes = await readFile(new URL('../public/assets/Hashir-Nihal-Resume.pdf', import.meta.url));
  const task = getDocument({ data: new Uint8Array(bytes), useSystemFonts: true });
  try {
    const pdf = await task.promise;
    assert.equal(pdf.numPages, 2);
    const pages = [];
    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number);
      const content = await page.getTextContent();
      const items = content.items.filter(item => 'str' in item && item.str.trim());
      assert.ok(items.length > 0, `Page ${number} must contain readable text`);
      for (const item of items) {
        const [, , right, top] = page.view;
        const x = item.transform[4];
        const y = item.transform[5];
        assert.ok(x >= 0 && x + item.width <= right + 1 && y >= 0 && y + item.height <= top + 1, `Clipped PDF text: ${item.str}`);
      }
      pages.push(items.map(item => item.str).join(' ').replace(/\s+/g, ' '));
    }
    const text = pages.join(' ');
    assert.ok(pages[0].startsWith(profile.fullName));
    assert.ok(text.includes(`${profile.role} at ${profile.organization}`));
    for (const job of timeline.filter(item => ['2025', '2024'].includes(item.id))) {
      assert.ok(text.includes(job.role.replace(', ', ' | ')), job.role);
      assert.ok(text.includes(job.period), job.period);
      assert.ok(resumePage().includes(job.period), `Online resume date mismatch: ${job.period}`);
    }
    for (const value of [resume.summary, ...resume.highlights, ...resume.leadership, resume.publication, ...awards.map(award => award.resumeLabel), ...foundations.flatMap(item => [item.title, item.place, item.date])]) {
      assert.ok(text.includes(value), `Missing PDF content: ${value}`);
      assert.ok(resumePage().includes(escape(value)), `Missing online resume content: ${value}`);
    }
  } finally {
    await task.destroy();
  }
});
