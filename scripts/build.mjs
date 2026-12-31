import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { finished } from 'node:stream/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import PDFDocument from 'pdfkit';
import { profile, projects, selectedProjects, categories, awards, skills, foundations, resume, profileAnswers } from '../content/portfolio.mjs';
import { escape, homePage, profilePage, projectPage, recognitionPage, resumePage, demoPage, notFoundPage } from './components.mjs';
import { validateContent } from './validate.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = resolve(root, 'public');
validateContent({ profile, projects, categories, awards, profileAnswers });
await mkdir(resolve(output, 'assets'), { recursive: true });

for (const [size, filename] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png']]) {
  await sharp(resolve(output, 'favicon.svg')).resize(size, size).png().toFile(resolve(output, 'assets', filename));
}

for (const width of [480, 960]) {
  await sharp(resolve(output, 'assets', 'hashir.jpg')).rotate().resize({ width }).webp({ quality: 82 }).toFile(resolve(output, 'assets', `hashir-${width}.webp`));
}

const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#101216"/><circle cx="1090" cy="100" r="370" fill="#191d2a"/><circle cx="1150" cy="20" r="220" fill="#262639"/><text x="85" y="126" fill="#c5efa1" font-family="Arial" font-size="23" letter-spacing="4">SOFTWARE ENGINEER AT ABB</text><text x="78" y="288" fill="#f3f3f1" font-family="Arial" font-size="76" font-weight="bold">${escape(profile.fullName)}<tspan fill="#c5efa1">.</tspan></text><text x="85" y="380" fill="#bec3cf" font-family="Arial" font-size="32">Frontend. AI innovation. Design systems.</text><path d="M85 454H1115" stroke="#3b414b"/><text x="85" y="519" fill="#c5efa1" font-family="Arial" font-size="22">ANGULAR / REACT / MCP / UX ENGINEERING</text></svg>`;
await sharp(Buffer.from(social)).png().toFile(resolve(output, 'assets', 'social-card.png'));

const pages = [
  ['index.html', homePage()],
  ['profile/index.html', profilePage()],
  ['recognition/index.html', recognitionPage()],
  ['resume/index.html', resumePage()],
  ['demo/index.html', demoPage()],
  ['404.html', notFoundPage()],
  ...projects.map(project => [`projects/${project.id}/index.html`, projectPage(project)])
];
for (const [path, html] of pages) {
  const destination = resolve(output, path);
  await mkdir(resolve(destination, '..'), { recursive: true });
  await writeFile(destination, html, 'utf8');
}

const pdf = new PDFDocument({ size: 'A4', margin: 48, info: { Title: `${profile.fullName} - ${profile.role}`, Author: profile.fullName, Subject: 'Public professional profile' } });
const stream = createWriteStream(resolve(output, 'assets', 'Hashir-Nihal-Resume.pdf'));
pdf.pipe(stream);
const color = '#1c2633';
function heading(text) {
  pdf.moveDown(0.65).font('Helvetica-Bold').fontSize(12).fillColor(color).text(text).moveDown(0.35);
}
function paragraph(text, options = {}) {
  pdf.font('Helvetica').fontSize(9.5).fillColor('#334155').text(text, { lineGap: 2, ...options }).moveDown(0.4);
}
function bullet(text) { paragraph(`- ${text}`); }
pdf.font('Helvetica-Bold').fontSize(27).fillColor(color).text(profile.fullName);
paragraph(`${profile.role} at ${profile.organization} | Frontend, AI Innovation & Design Systems`);
paragraph(`${profile.location} | ${profile.email}`);
paragraph(profile.linkedin, { link: profile.linkedin });
heading('PROFILE');
paragraph(resume.summary);
heading('PROFESSIONAL EXPERIENCE');
pdf.font('Helvetica-Bold').fontSize(11).fillColor(color).text('Software Engineer | ABB');
paragraph('July 2025 - present | Bengaluru, India');
resume.highlights.forEach(bullet);
pdf.moveDown(0.3).font('Helvetica-Bold').fontSize(11).fillColor(color).text('Software Developer Intern | ABB');
paragraph('July 2024 - June 2025 | Angular, Angular Material, and frontend development.');
heading('EDUCATION');
foundations.forEach(item => paragraph(`${item.title} | ${item.place} | ${item.date}`));
pdf.addPage();
pdf.font('Helvetica-Bold').fontSize(19).fillColor(color).text(`${profile.fullName} | Continued`);
heading('TECHNICAL SKILLS');
skills.forEach(skill => paragraph(`${skill.title}: ${skill.items.join(', ')}`));
heading('LEADERSHIP & COLLABORATION');
resume.leadership.forEach(bullet);
heading('AWARDS & RECOGNITION');
awards.forEach(award => bullet(award.resumeLabel));
heading('PUBLICATION');
paragraph(resume.publication);
heading('ADDITIONAL EXPERIENCE & COMMUNITY');
paragraph('Operation Professional, Mark4Bi: September 2023 - January 2024. Business Development Associate Intern, Steyp: March 2023 - January 2024.');
paragraph('Earlier community contributions include IEEE, MEAFOSS, and NSS.');
heading('PORTFOLIO');
paragraph(profile.url, { link: profile.url });
pdf.end();
await finished(stream);

const routes = ['/', '/profile/', '/recognition/', '/resume/', '/demo/', ...projects.map(project => `/projects/${project.id}/`)];
await writeFile(resolve(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(path => `<url><loc>${profile.url}${path}</loc></url>`).join('')}</urlset>\n`);
await writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${profile.url}/sitemap.xml\n`);
const primarySources = [...new Map(profileAnswers.flatMap(answer => answer.links).filter(link => !link.url.startsWith(profile.url)).map(link => [link.url, link])).values()];
await writeFile(resolve(output, 'llms.txt'), `# ${profile.fullName}\n\n> ${profile.bio}\n\n${profile.disclaimer}\n\n## Profile\n\n- [Portfolio](${profile.url}/): Selected work and professional background.\n- [Profile and answers](${profile.url}/profile/): Short, sourced answers about his work, awards, research, education, and contact details.\n- [Career summary](${profile.url}/resume/): Experience, education, and skills.\n- [Recognition](${profile.url}/recognition/): Original certificates and public announcements.\n\n## Selected work\n\n${selectedProjects.map(project => `- [${project.title}](${profile.url}/projects/${project.id}/): ${project.summary}`).join('\n')}\n\n## Public sources\n\n${primarySources.map(link => `- [${link.label}](${link.url})`).join('\n')}\n`, 'utf8');

// Hash JSON-LD per page rather than permitting arbitrary inline scripts.
const hashes = new Set();
for (const [, html] of pages) {
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    hashes.add(`'sha256-${createHash('sha256').update(match[1]).digest('base64')}'`);
  }
}
const csp = `default-src 'self'; script-src 'self' ${[...hashes].join(' ')}; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`;
await writeFile(resolve(output, '_headers'), `/*\n  Content-Security-Policy: ${csp}\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n/assets/Hashir-Nihal-Resume.pdf\n  Content-Disposition: attachment; filename="Hashir-Nihal-Resume.pdf"\n`);
await readFile(resolve(output, 'app.js'));
console.log(`Built ${pages.length} HTML pages, ${projects.length} project pages, responsive WebP portraits, social image, PDF resume, sitemap, and security headers.`);
