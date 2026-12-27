import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { profile, projects, selectedProjects, categories, awards } from '../content/portfolio.mjs';
import { validateContent } from '../scripts/validate.mjs';
import { escape, projectPage, recognitionPage, resumePage } from '../scripts/components.mjs';

const content = { profile, projects, categories, awards };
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
