import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projects, selectedProjects, awards, profileAnswers } from '../content/portfolio.mjs';

test('selected work is concise with expandable experience and an immediate contact route', async ({ page }, testInfo) => {
  await page.goto('/');
  const cards = page.locator('#work .project-card:visible');
  await expect(cards).toHaveCount(testInfo.project.name === 'mobile' ? 3 : 6);
  if (testInfo.project.name === 'mobile') await page.locator('.more-selected summary').click();
  await expect(cards).toHaveCount(selectedProjects.length);
  await expect(page.locator('.project-toolbar')).toHaveCount(0);
  await page.locator('.additional-work summary').click();
  await expect(page.locator('.additional-work li:visible')).toHaveCount(projects.length - selectedProjects.length);
  await expect(page.locator('.additional-work').getByRole('link')).toHaveCount(5);
  for (const project of projects.filter(project => project.highlighted)) {
    await expect(page.locator('.additional-work').getByRole('link', { name: project.title, exact: true })).toHaveAttribute('href', `/projects/${project.id}/`);
  }
  const notes = page.locator('.additional-work-notes');
  await expect(notes.getByRole('link')).toHaveCount(0);
  for (const project of projects.filter(project => !project.featured && !project.highlighted)) {
    await expect(notes).toContainText(project.title);
    await expect(notes).toContainText(project.summary);
  }
  await page.getByRole('link', { name: 'Discuss a project', exact: true }).click();
  await expect(page).toHaveURL(/#contact$/);
});

test('project shortcuts support keyboard navigation to visible selected work', async ({ page }) => {
  await page.goto('/');
  const index = page.getByRole('navigation', { name: 'Explore selected projects' });
  for (const project of selectedProjects.slice(0, 3)) {
    const shortcut = index.getByRole('link', { name: project.title, exact: true });
    await shortcut.focus();
    await shortcut.press('Enter');
    await expect(page).toHaveURL(new RegExp(`#project-${project.id}$`));
    const card = page.locator(`#project-${project.id}`);
    await expect(card).toBeInViewport();
    await expect(card.getByRole('heading', { name: project.title, exact: true })).toBeVisible();
  }
});

test('pattern lab combines search and status with accessible empty-state recovery', async ({ page }) => {
  await page.goto('/demo/');
  const rows = page.locator('[data-demo-row]:visible');
  await expect(rows).toHaveCount(6);
  await page.getByRole('combobox', { name: 'Status', exact: true }).selectOption('Ready');
  await expect(rows).toHaveCount(3);
  await page.getByRole('searchbox', { name: 'Search components' }).fill('feedback');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Toast');
  await page.getByRole('searchbox').fill('nothing-matches');
  await expect(page.getByRole('heading', { name: 'No components match.' })).toBeVisible();
  await page.getByRole('button', { name: 'Show all components' }).click();
  await expect(rows).toHaveCount(6);
  await expect(page.getByRole('searchbox')).toBeFocused();
  await expect(page.locator('#demo-count')).toHaveText('6 of 6 components');
});

test('themes persist across page navigation and keyboard tab controls expose the right panel', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  const timeline = page.getByRole('tablist', { name: 'Career timeline' });
  await timeline.getByRole('tab', { name: /2026/ }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#timeline-panel-2025')).toBeVisible();
  await expect(page.locator('#timeline-panel-2026')).toBeHidden();
  await page.keyboard.press('End');
  await expect(page.locator('#timeline-panel-foundations')).toBeVisible();
  const skills = page.getByRole('tablist', { name: 'Skill categories' });
  await skills.getByRole('tab', { name: 'Frontend' }).focus();
  await page.keyboard.press('End');
  await expect(page.getByRole('tab', { name: 'Tools', exact: true })).toBeFocused();
  await expect(page.locator('#skill-panel-tools')).toBeVisible();
  await page.locator('#skill-panel-tools').getByRole('link', { name: 'See these skills in practice' }).click();
  await expect(page).toHaveURL(/\/projects\/glo\/$/);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Angular application modernization');
});

test('authentic award certificates and source links retain keyboard focus in dialogs', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.award-card:visible')).toHaveCount(3);
  const opener = page.locator('[data-award="pinnacle"]');
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('12 October 2026');
  await expect(dialog.locator('.award-photo img')).toHaveAttribute('src', '/assets/pinnacle-recognition.webp');
  await expect(dialog.getByRole('link', { name: /View original LinkedIn post/ })).toHaveAttribute('href', awards[0].source);
  await expect(dialog.getByRole('button', { name: 'Close recognition' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('link', { name: 'Open full recognition gallery' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await page.goto('/recognition/');
  await expect(page.locator('.recognition-details > article')).toHaveCount(awards.length);
  await expect(page.locator('.award-photo img')).toHaveCount(4);
  await expect(page.locator('.media-placeholder')).toHaveCount(0);
});

test('PDF download is real and download failures show a recovery route', async ({ page }) => {
  await page.goto('/');
  const downloadLink = page.locator('.hero-secondary a[download]');
  const downloadEvent = page.waitForEvent('download');
  await downloadLink.click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toBe('Hashir-Nihal-Resume.pdf');
  expect(await download.failure()).toBeNull();
  await expect(downloadLink).not.toHaveAttribute('aria-busy', 'true');
  await page.getByRole('link', { name: 'Read resume online', exact: true }).click();
  await expect(page).toHaveURL(/\/resume\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Muhammed Hashir Nihal.');
  await expect(page.getByRole('heading', { name: 'Software Engineer, ABB', exact: true })).toBeVisible();
  await expect(page.locator('.resume-page')).toContainText('July 2025 - present');
  await page.goBack();
  await page.route('**/assets/Hashir-Nihal-Resume.pdf', route => route.fulfill({ status: 503, contentType: 'text/plain', body: 'Unavailable' }));
  await downloadLink.click();
  await expect(page.locator('#global-status')).toContainText('could not be downloaded');
  await expect(page.getByRole('link', { name: 'Open career summary', exact: true }).last()).toBeVisible();
  await expect(downloadLink).not.toHaveAttribute('aria-busy', 'true');
});

test('clipboard and theme storage failures are explicit without breaking navigation', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => { throw new Error('Clipboard blocked'); } } });
    Storage.prototype.setItem = () => { throw new Error('Storage blocked'); };
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Copy email address' }).click();
  await expect(page.locator('#global-status')).toContainText('Clipboard access was blocked');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('#global-status')).toContainText('preference could not be saved');
});

test('pages are responsive, keyboard navigable, and free of runtime errors', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await expect(page.locator('.menu-close-icon')).toBeVisible();
    await expect(page.locator('.menu-open-icon')).toBeHidden();
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.locator('#main-nav').getByRole('link', { name: 'Work', exact: true }).click();
    await expect(page.locator('#main-nav')).toBeHidden();
  }
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBeTruthy();
  }
  const anchors = await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute('href')).filter(href => !document.querySelector(href)));
  expect(anchors).toEqual([]);
  await expect(page.locator('h1')).toHaveCount(1);
  expect(await page.locator('.portrait img').evaluate(img => img.complete && img.naturalWidth > 0)).toBeTruthy();
  expect(errors).toEqual([]);
});

test('recruiter view keeps location, readable labels, and a compact mobile page', async ({ page }, testInfo) => {
  await page.goto('/');
  await expect(page.locator('#hero-title')).toHaveText('Muhammed Hashir Nihal.');
  await expect(page.locator('.hero-intro')).toHaveText('SOFTWARE ENGINEER AT ABB');
  const name = await page.locator('#hero-title').boundingBox();
  const role = await page.locator('.hero-intro').boundingBox();
  expect(role.y).toBeGreaterThanOrEqual(name.y + name.height);
  await expect(page.locator('.portrait img')).toHaveCSS('filter', 'none');
  expect(await page.locator('.portrait').evaluate(node => getComputedStyle(node, '::after').content)).toBe('none');
  await expect(page.locator('.hero-location')).toBeVisible();
  await expect(page.locator('.hero-location')).toContainText('Based in Bengaluru');
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  const size = await page.locator('.project-card .eyebrow').first().evaluate(node => parseFloat(getComputedStyle(node).fontSize));
  expect(size).toBeGreaterThanOrEqual(12);
  const portrait = await page.locator('.portrait').boundingBox();
  const badge = await page.locator('.portrait-badge').boundingBox();
  expect(badge.y).toBeGreaterThanOrEqual(portrait.y + portrait.height);
  if (testInfo.project.name === 'mobile') {
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThan(10000);
    for (const tab of await page.locator('.tab-buttons button').all()) {
      const rect = await tab.boundingBox();
      expect(rect.x).toBeGreaterThanOrEqual(0);
      expect(rect.x + rect.width).toBeLessThanOrEqual(390);
    }
  }
});

test('light and dark UI and a representative case study pass automated accessibility checks', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('/');
  await page.locator('.additional-work summary').click();
  for (const theme of ['dark', 'light']) {
    if (theme === 'light') await page.getByRole('button', { name: 'Switch to light theme' }).click();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations, JSON.stringify(results.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) })))).toEqual([]);
  }
  for (const route of ['/projects/arcadia-mcp/', '/demo/', '/recognition/', '/profile/', '/resume/']) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations, route).toEqual([]);
  }
});

test('the H identity loads consistently and the header logo returns home', async ({ page, request }) => {
  for (const path of ['/', '/projects/arcadia-mcp/']) {
    await page.goto(path);
    const logo = page.locator('.site-header .wordmark');
    await expect(logo).toHaveAccessibleName('Hashir Nihal home');
    const favicon = await page.locator('link[rel="icon"][type="image/svg+xml"]').getAttribute('href');
    await expect(logo.locator('img')).toHaveAttribute('src', favicon);
    expect(await logo.locator('img').evaluate(img => img.complete && img.naturalWidth > 0)).toBeTruthy();
    for (const href of await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll(links => links.map(link => link.href))) {
      const response = await request.get(href);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toMatch(/^image\//);
    }
    await logo.click();
    await expect(page).toHaveURL('/');
  }
});

test('all generated routes and assets resolve, and missing routes show an honest 404', async ({ request, page }) => {
  for (const path of ['/resume/', '/recognition/', '/demo/', '/profile/', '/llms.txt', '/robots.txt', '/sitemap.xml', '/assets/hashir-480.webp', '/assets/hashir-960.webp', '/assets/social-card.png', '/assets/Hashir-Nihal-Resume.pdf', ...awards.filter(a => a.photo).map(a => a.photo), ...projects.map(p => `/projects/${p.id}/`)]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }
  const response = await page.goto('/does-not-exist/');
  expect(response.status()).toBe(404);
  await expect(page.getByRole('heading', { name: "This page isn't here." })).toBeVisible();
  await page.getByRole('link', { name: 'Back to portfolio', exact: true }).click();
  await expect(page).toHaveURL('/');
});

test('core content, case studies and resume remain usable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4186/');
  await expect(page.locator('#work .project-card:visible')).toHaveCount(selectedProjects.length);
  await expect(page.locator('.theme-toggle')).toBeHidden();
  await page.getByRole('link', { name: 'Profile & answers' }).click();
  for (const answer of profileAnswers) {
    await expect(page.getByRole('heading', { name: answer.question, exact: true })).toBeVisible();
    await expect(page.locator(`#${answer.id} > p`)).toHaveText(answer.answer);
  }
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBeTruthy();
  }
  await page.getByRole('link', { name: 'Education and career summary', exact: true }).click();
  await expect(page).toHaveURL('http://127.0.0.1:4186/resume/');
  await page.goBack();
  await page.getByRole('link', { name: 'Back to portfolio', exact: true }).click();
  await page.locator('#project-arcadia-mcp').getByRole('link', { name: 'Arcadia MCP Server', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'My role', exact: true })).toBeVisible();
  await page.goto('http://127.0.0.1:4186/demo/');
  await expect(page.locator('[data-demo-row]:visible')).toHaveCount(6);
  await expect(page.locator('.demo-controls')).toBeHidden();
  await page.goto('http://127.0.0.1:4186/resume/');
  await expect(page.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('href', '/assets/Hashir-Nihal-Resume.pdf');
  await context.close();
});
