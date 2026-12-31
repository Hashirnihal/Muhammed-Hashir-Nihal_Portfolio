import { profile, projects, selectedProjects, timeline, skills, awards, principles, foundations, resume, profileAnswers } from '../content/portfolio.mjs';

export function escape(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

export function icon(name, className = '') {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    diagonal: '<path d="M6 18 18 6M6 6h12v12"/>',
    down: '<path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4"/>',
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    layers: '<path d="m12 3 10 5-10 5L2 8Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
    spark: '<path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z"/>',
    activity: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
    shield: '<path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6Z"/><path d="m8 12 3 3 5-6"/>',
    people: '<circle cx="9" cy="7" r="3"/><path d="M3 21v-4a6 6 0 0 1 12 0v4M16 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v3"/>',
    trophy: '<path d="M7 3h10v7a5 5 0 0 1-10 0Zm0 2H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4M12 15v5m-5 1h10"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6Z"/>',
    terminal: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m7 0h5"/>',
    moon: '<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m5 5 14 14M5 19 19 5"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
    pin: '<path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 0 1 14 0Z"/><circle cx="12" cy="9" r="2"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1"/><path d="m3 18 6-6 4 4 3-3 5 5"/>'
  };
  if (!paths[name]) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

const tags = items => `<ul class="tags">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;
const list = items => `<ul class="check-list">${items.map(item => `<li>${icon('check')}<span>${escape(item)}</span></li>`).join('')}</ul>`;
const sectionHeading = (label, title, description = '') => `<div class="section-heading"><div><p class="eyebrow">${escape(label)}</p><h2>${title}</h2></div>${description ? `<p class="section-description">${escape(description)}</p>` : ''}</div>`;
const external = (url, text, className = 'text-link') => `<a class="${className}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(text)} ${icon('diagonal')}<span class="sr-only"> (opens in a new tab)</span></a>`;
const caseLink = (id, text = 'Explore case study', className = 'text-link') => `<a class="${className}" href="/projects/${escape(id)}/">${escape(text)} ${icon('arrow')}</a>`;

function header(home) {
  const nav = [['about', 'About'], ['work', 'Work'], ['experience', 'Experience'], ['skills', 'Skills']];
  return `<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="container header-inner">
    <a class="wordmark" href="/" aria-label="Hashir Nihal home"><img class="monogram" src="/favicon.svg?v=h1" width="44" height="44" alt=""> <span class="wordmark-name">HASHIR NIHAL</span></a>
    <nav id="main-nav" aria-label="Main navigation">${nav.map(([id, label]) => `<a href="${home ? '' : '/'}#${id}">${label}</a>`).join('')}<a class="nav-contact" href="${home ? '' : '/'}#contact">Let's talk ${icon('diagonal')}</a></nav>
    <div class="header-actions"><button class="icon-button theme-toggle" type="button" aria-label="Switch to light theme" hidden><span class="theme-sun">${icon('sun')}</span><span class="theme-moon">${icon('moon')}</span></button><button class="icon-button menu-toggle" type="button" aria-label="Open navigation" aria-controls="main-nav" aria-expanded="false" hidden><span class="menu-open-icon">${icon('menu')}</span><span class="menu-close-icon">${icon('close')}</span></button></div>
    </div></header><div class="scroll-progress" aria-hidden="true"></div>`;
}

function footer() {
  return `<footer class="site-footer container"><div class="footer-top"><a class="wordmark" href="/" aria-label="Hashir Nihal home"><img class="monogram" src="/favicon.svg?v=h1" width="44" height="44" alt=""></a><p>Engineering with intent. Growing with curiosity.</p><a class="text-link" href="#main">Back to top ${icon('arrow', 'up-arrow')}</a></div><div class="footer-bottom"><p>&copy; ${new Date().getFullYear()} ${escape(profile.fullName)}</p><p>${escape(profile.disclaimer)}</p></div></footer><p id="global-status" class="toast" role="status" aria-live="polite"></p>`;
}

export function layout({ title, description = profile.bio, path = '/', body, home = false, indexable = true, citations = [] }) {
  const url = `${profile.url}${path}`;
  const pageTitle = home ? `${profile.fullName} | ${profile.role} at ${profile.organization}` : `${title} | ${profile.fullName}`;
  const personId = `${profile.url}/#person`;
  const websiteId = `${profile.url}/#website`;
  const isProfile = home || path === '/profile/';
  const graph = [
    {
      '@type': 'Person', '@id': personId, name: profile.fullName, alternateName: profile.name,
      jobTitle: profile.role, description: profile.bio, url: `${profile.url}/`, image: `${profile.url}/assets/hashir-960.webp`,
      worksFor: { '@type': 'Organization', name: profile.organization },
      workLocation: { '@type': 'Place', name: profile.location },
      sameAs: [profile.linkedin, profile.github],
      knowsAbout: [...new Set(skills.flatMap(skill => skill.items))],
      alumniOf: foundations.map(item => ({ '@type': 'EducationalOrganization', name: item.place })),
      award: awards.filter(award => ['pinnacle', 'rising-star'].includes(award.id)).map(award => `${award.title}, ${award.label}`)
    },
    {
      '@type': 'WebSite', '@id': websiteId, url: `${profile.url}/`, name: `${profile.fullName} - Portfolio`,
      inLanguage: 'en', publisher: { '@id': personId }
    },
    {
      '@type': isProfile ? 'ProfilePage' : 'WebPage', '@id': `${url}#webpage`, url,
      name: pageTitle, description, inLanguage: 'en', isPartOf: { '@id': websiteId },
      about: { '@id': personId }, author: { '@id': personId },
      ...(isProfile ? { mainEntity: { '@id': personId } } : {}),
      ...(citations.length ? { citation: citations } : {})
    }
  ];
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#111612"><meta name="color-scheme" content="dark light">
  <title>${escape(pageTitle)}</title><meta name="description" content="${escape(description)}">
  <meta name="author" content="${escape(profile.fullName)}">${home ? '<meta name="google-site-verification" content="mUyN20-4NgTKZkKUArKE3qr8EtzFvfcUV6-WTLE86kg"><meta name="msvalidate.01" content="4CB3E41D6ED0F8C5A1D342C59BB97E4A">' : ''}
  <meta name="robots" content="${indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow'}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="${isProfile ? 'profile' : 'website'}"><meta property="og:site_name" content="${escape(profile.fullName)}"><meta property="og:title" content="${escape(pageTitle)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${profile.url}/assets/social-card.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Muhammed Hashir Nihal - Software Engineer at ABB. Frontend, AI innovation, and design systems.">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(pageTitle)}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${profile.url}/assets/social-card.png"><meta name="twitter:image:alt" content="Muhammed Hashir Nihal - Software Engineer at ABB">
  <link rel="icon" href="/assets/favicon-32.png?v=h1" type="image/png" sizes="32x32">
  <link rel="icon" href="/favicon.svg?v=h1" type="image/svg+xml" sizes="any">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png?v=h1" sizes="180x180">
  <link rel="stylesheet" href="/styles.css">
  <script src="/theme.js"></script><script src="/app.js" defer></script>
${indexable ? `<script type="application/ld+json">${json}</script>` : ''}
</head>
<body>${header(home)}<main id="main" tabindex="-1">${body}</main>${footer()}</body></html>`;
}

function conceptDiagram(project, compact = false) {
  const steps = project.diagram || ['Understand', 'Implement', 'Review', 'Refine'];
  return `<div class="concept-diagram ${compact ? 'compact' : ''} tone-${project.tone}"><div class="diagram-label"><span>${icon(project.icon)} ${escape(project.title)}</span><span>CONCEPT MAP</span></div><ol class="diagram-flow">${steps.map((step, index) => `<li><span class="diagram-number">0${index + 1}</span><span>${escape(step)}</span>${index < steps.length - 1 ? icon('arrow') : icon('check')}</li>`).join('')}</ol></div>`;
}

function projectCard(project) {
  return `<article id="project-${project.id}" class="project-card tone-${project.tone}">${projectIllustration(project)}<div class="project-card-copy"><div class="project-card-top"><p class="eyebrow small">${escape(project.label)}</p>${project.period ? `<span class="meta-label">${escape(project.period)}</span>` : ''}</div><h3><a href="/projects/${project.id}/">${escape(project.title)}</a></h3><p>${escape(project.summary)}</p>${tags(project.tags)}<div class="project-card-bottom">${caseLink(project.id, 'Read case study')}</div></div></article>`;
}

function projectIllustration(project) {
  const drawings = {
    'arcadia-mcp': '<path class="art-wire" d="M95 65h70l40 65-40 65H95M265 130h60"/><rect x="35" y="37" width="70" height="56" rx="12"/><rect x="35" y="167" width="70" height="56" rx="12"/><rect class="art-fill" x="175" y="75" width="115" height="110" rx="28"/><path class="art-ink" d="m232 96 8 25 26 9-26 9-8 25-9-25-25-9 25-9Z"/><rect x="325" y="91" width="69" height="78" rx="12"/><path d="m350 116-9 14 9 14m18-28 9 14-9 14M54 56h32M54 72h21M56 185h27v21H56Z"/>',
    'design2code': '<rect x="34" y="50" width="155" height="165" rx="14"/><path d="M34 78h155M49 64h5m7 0h5m7 0h5"/><rect class="art-fill" x="51" y="95" width="54" height="52" rx="8"/><path d="M118 105h49m-49 14h36M52 164h114m-114 17h83"/><rect class="art-fill" x="229" y="30" width="155" height="165" rx="14"/><path class="art-ink" d="M229 58h155m-126 43-12 12 12 12m21-24 12 12-12 12m-3-30-14 35m-17 25h74m-74 15h106"/><path class="art-wire" d="M157 230h124m-14-10 15 10-15 10"/>',
    'arcadia-design-system': '<rect x="54" y="45" width="310" height="172" rx="18"/><rect class="art-fill" x="72" y="63" width="81" height="67" rx="10"/><circle class="art-ink" cx="113" cy="96" r="17"/><rect x="167" y="63" width="81" height="67" rx="10"/><path d="m193 94 10 10 19-22"/><rect x="262" y="63" width="81" height="67" rx="10"/><path d="M282 87h41m-41 13h25m-25 12h33"/><rect x="72" y="145" width="126" height="52" rx="26"/><rect class="art-fill" x="212" y="145" width="131" height="52" rx="10"/><path class="art-ink" d="M243 171h64m-12-9 12 9-12 9"/>',
    gcp100: '<rect x="32" y="37" width="350" height="189" rx="16"/><path d="M32 69h350M94 69v157M49 54h5m7 0h5m7 0h5M49 93h27m-27 23h18m-18 23h27"/><rect class="art-fill" x="111" y="88" width="70" height="44" rx="7"/><rect x="195" y="88" width="70" height="44" rx="7"/><rect x="279" y="88" width="83" height="44" rx="7"/><path class="art-wire" d="M114 201v-40m27 40v-26m27 26v-53m27 53v-35m27 35v-48m27 48v-61M273 202l23-20 21 6 25-35 19 8"/>',
    glo: '<rect x="38" y="84" width="95" height="102" rx="14"/><path d="m72 116-10 19 10 19m26-38 10 19-10 19"/><rect x="167" y="64" width="94" height="102" rx="14"/><path d="M188 91h52m-52 17h37m-37 17h52"/><rect class="art-fill" x="295" y="44" width="94" height="102" rx="14"/><path class="art-ink" d="m320 94 14 14 29-31"/><path class="art-wire" d="M133 134h34m94-20h34M84 212h130l129-32m-16-5 16 5-9 14"/>',
    'tree-cutting-detection': '<path d="M40 71V42h39m269 0h39v29M40 192v30h39m269 0h39v-30"/><path class="art-fill" d="m132 56-47 75h28l-37 53h112l-37-53h29Z"/><path d="M130 184v29m157-144-46 69h26l-35 49h108l-35-49h28Zm0 118v26"/><rect class="art-wire" x="60" y="43" width="142" height="186" rx="9"/><path class="art-wire" d="M226 42h125v187H226M61 156h290"/><circle class="art-fill" cx="371" cy="118" r="7"/>'
  };
  if (!drawings[project.id]) throw new Error(`Missing project illustration: ${project.id}`);
  return `<div class="project-visual" aria-hidden="true"><span class="visual-caption">CONCEPT / ${String(selectedProjects.indexOf(project) + 1).padStart(2, '0')}</span><svg class="project-art" viewBox="0 0 420 260" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${drawings[project.id]}</svg><span class="visual-corner">${icon('diagonal')}</span></div>`;
}

function awardCard(award) {
  return `<article class="award-card tone-${award.tone}" data-award-category="${award.category}">${award.photo ? `<img class="award-thumbnail" src="${award.photo}" alt="${escape(award.photoAlt)}" loading="lazy" width="480" height="680">` : ''}<p class="eyebrow small">${escape(award.label)}</p><h3>${escape(award.title)}</h3><a class="text-link" href="/recognition/#${award.id}" data-award="${award.id}">View recognition ${icon('diagonal')}</a></article>`;
}

function awardDetails(award, modal = false) {
  return `<div class="award-detail tone-${award.tone}"><p class="eyebrow">${escape(award.label)}</p><h2 ${modal ? 'id="award-dialog-title"' : ''}>${escape(award.title)}</h2><p class="lead">${escape(award.description)}</p><p>${escape(award.detail)}</p>${award.photo ? `<figure class="award-photo"><img src="${escape(award.photo)}" alt="${escape(award.photoAlt)}" loading="lazy"><figcaption>${escape(award.caption)}</figcaption></figure><a class="text-link" href="${escape(award.photo)}" target="_blank" rel="noopener noreferrer">View full-size image ${icon('diagonal')}<span class="sr-only"> (opens in a new tab)</span></a>` : ''}${award.source ? external(award.source, 'View original LinkedIn post') : ''}</div>`;
}

export function homePage() {
  const additionalWork = projects.filter(project => !project.featured);
  const body = `
  <section class="hero container" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="hero-kicker"><span class="status-dot"></span> FRONTEND / AI / DESIGN SYSTEMS</p>
      <h1 id="hero-title">${escape(profile.fullName)}<span class="accent">.</span></h1>
      <div class="hero-intro"><span class="status-dot"></span> SOFTWARE ENGINEER AT ABB</div>
      <p class="hero-subheading">${escape(profile.headline)}</p>
      <p class="hero-description">${escape(profile.summary)}</p>
      <p class="hero-location">${icon('pin')} Based in Bengaluru, from Kozhikode</p>
      <div class="hero-actions"><a class="button primary" href="#work">View my work ${icon('arrow')}</a><a class="button secondary" href="/demo/">Try the UI demo ${icon('code')}</a></div>
      <div class="hero-secondary"><a class="text-link" href="${profile.resume}" download>Download resume ${icon('down')}</a><a class="text-link" href="/resume/">Read resume online ${icon('arrow')}</a><a class="text-link" href="#contact">Contact me ${icon('diagonal')}</a></div>
    </div>
    <div class="hero-visual"><div class="portrait-decoration" aria-hidden="true"><span class="portrait-initial">H</span></div><span class="orbit-label orbit-label-code" aria-hidden="true">${icon('code')} Angular + React</span><span class="orbit-label orbit-label-system" aria-hidden="true">${icon('layers')} Design systems</span><figure class="portrait"><picture><source type="image/webp" srcset="/assets/hashir-480.webp 480w, /assets/hashir-960.webp 960w" sizes="(max-width: 720px) 80vw, 380px"><img src="/assets/hashir.jpg" width="1500" height="1875" alt="Hashir Nihal at graduation" fetchpriority="high"></picture></figure><a class="portrait-badge" href="#recognition"><span class="tile-icon">${icon('trophy')}</span><div><span class="meta-label">OCTOBER 2026</span><strong>Pinnacle Innovation Award</strong></div>${icon('diagonal')}</a></div>
  </section>

  <nav class="work-index container" aria-label="Explore selected projects">${selectedProjects.slice(0, 3).map((project, index) => `<a href="#project-${project.id}"><span class="work-index-number" aria-hidden="true">0${index + 1}</span><span>${escape(project.title)}</span>${icon('diagonal')}</a>`).join('')}</nav>

  <section id="about" class="section container about-section">
    <div>${sectionHeading('About', 'Engineering for the <em>next developer.</em>')}<details class="working-principles"><summary>How I work</summary>${principles.map(item => `<p><strong>${escape(item.title)}</strong><br>${escape(item.text)}</p>`).join('')}</details></div>
    <div class="about-copy">${profile.about.map(text => `<p>${escape(text)}</p>`).join('')}<div class="about-links">${external(profile.linkedin, 'Connect on LinkedIn')}<a class="text-link" href="/resume/">View career summary ${icon('arrow')}</a><a class="text-link" href="/profile/">Profile &amp; answers ${icon('arrow')}</a></div></div>
  </section>

  <section id="work" class="section container">
    <div id="innovations">${sectionHeading('Work', 'Selected <em>work</em>', 'Developer tooling, reusable interfaces, enterprise delivery, and published research.')}</div>
    <div class="project-grid project-grid-featured">${selectedProjects.slice(0, 3).map(projectCard).join('')}</div>
    <details class="more-selected" open><summary>More selected work: delivery &amp; research</summary><div class="project-grid">${selectedProjects.slice(3).map(projectCard).join('')}</div></details>
    <div class="work-actions"><a class="button primary" href="/demo/">Try the interactive UI pattern lab ${icon('arrow')}</a><a class="text-link" href="#contact">Discuss a project ${icon('diagonal')}</a><p>A responsive component dashboard built with fictional data.</p></div>
    <details id="more-work" class="additional-work"><summary>More experience</summary><ul>${additionalWork.filter(project => project.highlighted).map(project => `<li><a href="/projects/${project.id}/">${escape(project.title)}</a><span>${escape(project.summary)}</span></li>`).join('')}</ul><p class="eyebrow additional-work-label">Other contributions</p><ul class="additional-work-notes">${additionalWork.filter(project => !project.highlighted).map(project => `<li><strong>${escape(project.title)}.</strong> ${escape(project.summary)}</li>`).join('')}</ul></details>
  </section>

  <section id="experience" class="section section-tinted">
    <div class="container">${sectionHeading('Experience', 'From research <em>to industry.</em>')}
      <div class="tab-layout timeline-layout" data-tabs><div class="tab-buttons" aria-label="Career timeline">${timeline.map((item, i) => `<button type="button" id="timeline-tab-${item.id}" data-tab="${item.id}" aria-controls="timeline-panel-${item.id}" ${i === 0 ? 'class="selected"' : ''}><span class="timeline-year">${item.title}</span><span>${escape(item.subtitle)}</span>${icon('arrow')}</button>`).join('')}</div><div class="tab-content">${timeline.map(item => `<section id="timeline-panel-${item.id}" data-panel="${item.id}" aria-labelledby="timeline-tab-${item.id}"><p class="eyebrow">${escape(item.period)}</p><h3>${escape(item.role)}</h3><p class="lead">${escape(item.body)}</p>${list(item.bullets)}${item.link ? caseLink(item.link, 'Explore related work') : ''}</section>`).join('')}</div></div>
      <div class="education-row">${foundations.map(item => `<div>${icon('compass')}<div><h3>${escape(item.title)}</h3><p>${escape(item.place)} <span>&middot; ${escape(item.date)}</span></p></div></div>`).join('')}</div>
      <div id="recognition" class="recognition-summary"><div class="quality-heading"><h2>Recognition</h2><a class="text-link" href="/recognition/">View all recognition ${icon('arrow')}</a></div><div class="awards-grid">${awards.slice(0, 3).map(awardCard).join('')}</div><ul class="recognition-notes">${awards.slice(3).map(award => `<li><a href="/recognition/#${award.id}">${escape(award.title)}</a> &mdash; ${escape(award.description)}${award.id === 'advocacy' ? ' September - November 2026.' : ''}</li>`).join('')}</ul></div>
    </div>
  </section>

  <section id="skills" class="section section-tinted">
    <div class="container">${sectionHeading('Skills', 'A practical <em>toolkit.</em>', 'Explore the skills behind the selected projects.')}
    <div class="tab-layout skills-layout" data-tabs><div class="tab-buttons" aria-label="Skill categories">${skills.map((skill, i) => `<button type="button" id="skill-tab-${skill.id}" data-tab="${skill.id}" aria-controls="skill-panel-${skill.id}" ${i === 0 ? 'class="selected"' : ''}>${icon(skill.icon)}<span>${escape(skill.title)}</span>${icon('arrow')}</button>`).join('')}</div><div class="tab-content">${skills.map(skill => `<section id="skill-panel-${skill.id}" data-panel="${skill.id}" aria-labelledby="skill-tab-${skill.id}"><span class="large-symbol">${icon(skill.icon)}</span><h3>${escape(skill.heading)}</h3><p>${escape(skill.description)}</p>${tags(skill.items)}${caseLink(skill.project, 'See these skills in practice')}</section>`).join('')}</div></div></div>
  </section>

  ${contact()}
  <dialog id="award-dialog" aria-labelledby="award-dialog-title"><button class="icon-button dialog-close" type="button" aria-label="Close recognition">${icon('close')}</button><div id="award-dialog-content"></div><a class="text-link" href="/recognition/">Open full recognition gallery ${icon('arrow')}</a></dialog>
  ${awards.map(award => `<template id="award-template-${award.id}">${awardDetails(award, true)}</template>`).join('')}`;
  return layout({ title: 'Software Engineer | Frontend, AI & Design Systems', body, home: true });
}

function contact() {
  return `<section id="contact" class="section contact-section"><div class="container"><p class="eyebrow">Contact</p><div class="contact-main"><div><h2>Let's build something useful<span class="accent">.</span></h2><p>${escape(profile.availability)}</p><div class="email-row"><a href="mailto:${profile.email}" class="email-link">${profile.email} ${icon('diagonal')}</a><button class="icon-button copy-email" type="button" data-email="${profile.email}" aria-label="Copy email address" hidden>${icon('copy')}</button></div></div><div class="contact-aside">${external(profile.linkedin, 'Connect on LinkedIn', 'button secondary')}<a class="button secondary" href="${profile.resume}" download>Download resume ${icon('down')}</a><p>Based in Bengaluru, from Kozhikode<br>IST &middot; UTC +5:30</p></div></div></div></section>`;
}

export function projectPage(project) {
  if (!project.featured) {
    return layout({ title: project.title, description: project.summary, path: `/projects/${project.id}/`, body: `<div class="container standalone-page"><a class="back-link" href="/#more-work">${icon('arrow', 'back-arrow')} More experience</a><p class="eyebrow">${escape(project.label)}</p><h1>${escape(project.title)}</h1><p class="page-intro">${escape(project.summary)}</p><a class="button primary" href="/#contact">Happy to talk through this work ${icon('arrow')}</a></div>` });
  }
  const body = `<div class="container case-page"><a class="back-link" href="/#work">${icon('arrow', 'back-arrow')} Selected work</a><header class="case-hero tone-${project.tone}"><p class="eyebrow">${escape(project.label)}</p><h1>${escape(project.title)}<span class="accent">.</span></h1><p class="case-summary">${escape(project.summary)}</p>${tags(project.tags)}<dl class="case-facts"><div><dt>My role</dt><dd>${escape(project.role)}</dd></div>${project.period ? `<div><dt>Period</dt><dd>${escape(project.period)}</dd></div>` : ''}</dl></header>
    ${project.diagram ? conceptDiagram(project) : ''}
    <div class="case-layout"><nav class="case-nav" aria-label="Case study sections"><a href="#challenge">The problem</a><a href="#contribution">My role</a><a href="#approach">Engineering choices</a><a href="#outcome">The result</a></nav><div class="case-body">
      <section id="challenge"><p class="eyebrow">01 / PROBLEM</p><h2>The problem</h2><p>${escape(project.challenge)}</p></section>
      <section id="contribution"><p class="eyebrow">02 / ROLE</p><h2>My role</h2>${list(project.contributions)}</section>
      <section id="approach"><p class="eyebrow">03 / APPROACH</p><h2>Engineering choices</h2>${project.approach.map((item, i) => `<article class="approach-step"><span>0${i + 1}</span><div><h3>${escape(item.title)}</h3><p>${escape(item.text)}</p></div></article>`).join('')}</section>
      <section id="outcome"><p class="eyebrow">04 / RESULT</p><h2>The result</h2><p>${escape(project.outcome)}</p>${project.links.length ? `<div id="evidence" class="source-links">${project.links.map(link => external(link.url, link.label)).join('')}</div>` : ''}<div class="discussion-note">${icon('people')}<div><h3>Happy to talk through this project.</h3><p>${escape(project.discussion)}</p><a class="text-link" href="mailto:${profile.email}?subject=${encodeURIComponent(`Let's discuss ${project.title}`)}">Let's discuss it ${icon('diagonal')}</a></div></div></section>
    </div></div><div class="case-return"><a class="button secondary" href="/#work">${icon('arrow', 'back-arrow')} Back to selected work</a><a class="button primary" href="/#contact">Let's connect ${icon('diagonal')}</a></div></div>`;
  return layout({ title: project.title, description: project.summary, path: `/projects/${project.id}/`, body, citations: project.links.filter(link => !link.url.startsWith(profile.url)).map(link => link.url) });
}

export function profilePage() {
  const answerLink = link => link.url.startsWith(`${profile.url}/`)
    ? `<a class="text-link" href="${escape(link.url.slice(profile.url.length))}">${escape(link.label)} ${icon('arrow')}</a>`
    : external(link.url, link.label);
  return layout({
    title: 'Profile & answers', description: profile.bio, path: '/profile/',
    citations: [...new Set(profileAnswers.flatMap(answer => answer.links.map(link => link.url)).filter(url => !url.startsWith(profile.url)))],
    body: `<div class="container standalone-page resume-page profile-page"><a class="back-link" href="/">${icon('arrow', 'back-arrow')} Back to portfolio</a><p class="eyebrow">PROFILE &amp; ANSWERS</p><h1>${escape(profile.fullName)}<span class="accent">.</span></h1><p class="page-intro">${escape(profile.bio)}</p><p>Also known as ${escape(profile.name)}. The answers below link to career details, original recognition posts, and published research.</p>${profileAnswers.map(answer => `<section id="${answer.id}"><h2>${escape(answer.question)}</h2><p>${escape(answer.answer)}</p><div class="source-links">${answer.links.map(answerLink).join('')}</div></section>`).join('')}<a class="button primary" href="/#contact">Get in touch ${icon('arrow')}</a></div>`
  });
}

export function recognitionPage() {
  return layout({ title: 'Awards & Recognition', path: '/recognition/', body: `<div class="container standalone-page"><a class="back-link" href="/#recognition">${icon('arrow', 'back-arrow')} Back to portfolio</a><p class="eyebrow">RECOGNITION</p><h1>Achievements &amp;<br>appreciation<span class="accent">.</span></h1><p class="page-intro">Original certificates, team appreciation, and the posts behind them.</p><div class="recognition-details">${awards.map(award => `<article id="${award.id}">${awardDetails(award)}</article>`).join('')}</div></div>` });
}

export function resumePage() {
  return layout({ title: 'Resume', path: '/resume/', body: `<div class="container standalone-page resume-page"><a class="back-link" href="/">${icon('arrow', 'back-arrow')} Back to portfolio</a><div class="resume-heading"><div><p class="eyebrow">CAREER SUMMARY</p><h1>${escape(profile.fullName)}<span class="accent">.</span></h1><p>${escape(profile.role)} at ABB &middot; ${escape(profile.location)}</p></div><a class="button primary" href="${profile.resume}" download>Download PDF ${icon('down')}</a></div><section><h2>Profile</h2><p>${escape(resume.summary)}</p></section><section><h2>Experience</h2><h3>Software Engineer, ABB</h3><p class="muted">July 2025 - present &middot; Bengaluru, India</p>${list(resume.highlights)}<h3>Software Developer Intern, ABB</h3><p>July 2024 - June 2025. Angular, Angular Material, and frontend development.</p></section><section><h2>Leadership &amp; collaboration</h2>${list(resume.leadership)}</section><section><h2>Recognition</h2>${list(awards.map(award => award.resumeLabel))}</section><section><h2>Publication</h2><p>${escape(resume.publication)}</p>${external(selectedProjects.find(project => project.id === 'tree-cutting-detection').links[0].url, 'Read the paper')}</section><section><h2>Technical skills</h2>${skills.map(skill => `<p><strong>${escape(skill.title)}:</strong> ${escape(skill.items.join(', '))}</p>`).join('')}</section><section><h2>Education</h2>${foundations.map(item => `<p><strong>${escape(item.title)}</strong><br>${escape(item.place)} &middot; ${escape(item.date)}</p>`).join('')}</section><section><h2>Contact</h2><p><a href="mailto:${profile.email}">${profile.email}</a></p>${external(profile.linkedin, 'LinkedIn profile')}</section></div>` });
}

export function demoPage() {
  const components = [
    ['Button', 'Ready', 'Actions'], ['Data table', 'In review', 'Data display'], ['Navigation', 'Ready', 'Wayfinding'],
    ['Dialog', 'In review', 'Feedback'], ['Date picker', 'Planned', 'Input'], ['Toast', 'Ready', 'Feedback']
  ];
  return layout({ title: 'UI pattern lab', path: '/demo/', description: 'An original interactive component dashboard with fictional data.', body: `<div class="container standalone-page demo-page"><a class="back-link" href="/#work">${icon('arrow', 'back-arrow')} Selected work</a><p class="eyebrow">INTERACTIVE FRONTEND DEMO</p><h1>UI pattern lab<span class="accent">.</span></h1><p class="page-intro">An original component dashboard using fictional data. Try the search, status filter, empty state, and theme switch.</p><section class="demo-dashboard" aria-labelledby="demo-title"><div class="demo-heading"><div><p class="eyebrow">FICTIONAL WORKSPACE</p><h2 id="demo-title">Component library</h2></div><span class="pill">Design + engineering</span></div><div class="demo-controls" hidden><label>Search components<input id="demo-search" type="search" placeholder="Try dialog or feedback" autocomplete="off"></label><label>Status<select id="demo-status"><option value="all">All statuses</option><option>Ready</option><option>In review</option><option>Planned</option></select></label><button type="button" class="button secondary" id="demo-reset">Reset filters</button></div><p id="demo-count" role="status" aria-live="polite">6 components</p><table class="demo-table"><caption class="sr-only">Fictional component delivery status</caption><thead><tr><th scope="col">Component</th><th scope="col">Status</th><th scope="col">Category</th></tr></thead><tbody>${components.map(([name, status, category]) => `<tr data-demo-row data-status="${status}"><th scope="row">${name}</th><td><span class="demo-status" data-state="${status}">${status}</span></td><td>${category}</td></tr>`).join('')}</tbody></table><div id="demo-empty" class="empty-state" hidden><h3>No components match.</h3><p>Try another term or reset the filters.</p><button type="button" class="button secondary" id="demo-empty-reset">Show all components</button></div></section><section class="demo-decisions"><h2>Why these choices?</h2><ul class="check-list"><li>${icon('check')}<span><strong>Native controls:</strong> familiar keyboard and screen-reader behavior, without a custom dropdown.</span></li><li>${icon('check')}<span><strong>Explicit states:</strong> text labels, an announced result count, and a useful empty-state recovery.</span></li><li>${icon('check')}<span><strong>Progressive enhancement:</strong> all data remains visible without JavaScript; no visitor data leaves the browser.</span></li></ul><a class="text-link" href="/#contact">Talk through the implementation ${icon('arrow')}</a></section></div>` });
}

export function notFoundPage() {
  return layout({ title: 'Page not found', description: 'This portfolio page could not be found. Return to the homepage or explore selected work.', path: '/404.html', indexable: false, body: `<section class="container error-page"><p class="eyebrow">404 / A DIFFERENT DIRECTION</p><h1>This page isn't here.</h1><p>The link may have changed. Your next stop can still be a good one.</p><a class="button primary" href="/">Back to portfolio ${icon('arrow')}</a><a class="text-link" href="/#work">Explore the work ${icon('diagonal')}</a></section>` });
}
