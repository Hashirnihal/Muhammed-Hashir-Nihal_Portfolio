const status = document.querySelector('#global-status');
let statusTimer;
function notify(message, error = false, resumeLink = false) {
  clearTimeout(statusTimer);
  status.replaceChildren(document.createTextNode(message));
  if (resumeLink) {
    const link = document.createElement('a');
    link.href = '/resume/';
    link.textContent = 'Open career summary';
    status.append(' ', link);
  }
  status.dataset.tone = error ? 'error' : 'success';
  status.classList.add('visible');
  statusTimer = setTimeout(() => status.classList.remove('visible'), error ? 12000 : 5000);
}

const themeToggle = document.querySelector('.theme-toggle');
function syncThemeLabel() {
  const light = document.documentElement.dataset.theme === 'light';
  themeToggle.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} theme`);
  document.querySelector('meta[name="theme-color"]').content = light ? '#f4f3eb' : '#111612';
}
syncThemeLabel();
themeToggle.hidden = false;
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  syncThemeLabel();
  try { localStorage.setItem('portfolio-theme', theme); }
  catch (error) {
    console.warn('Theme preference could not be saved:', error);
    notify('Theme changed for this page. Browser storage is blocked, so the preference could not be saved.', true);
  }
});
if (window.portfolioThemeStorageError) notify('Browser storage is unavailable. Theme preferences will not persist.', true);

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu(restoreFocus = false) {
  const wasOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  navigation.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  if (wasOpen && restoreFocus) menuToggle.focus();
}
menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  navigation.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navigation.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  closeMenu();
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header-inner')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu(true);
});
navigation.addEventListener('focusout', event => {
  if (!navigation.contains(event.relatedTarget) && event.relatedTarget !== menuToggle) closeMenu();
});
window.matchMedia('(max-width: 950px)').addEventListener('change', () => closeMenu());

const moreSelected = document.querySelector('.more-selected');
if (moreSelected) moreSelected.open = !window.matchMedia('(max-width: 720px)').matches;

const demoControls = document.querySelector('.demo-controls');
if (demoControls) {
  const search = document.querySelector('#demo-search');
  const filter = document.querySelector('#demo-status');
  const rows = [...document.querySelectorAll('[data-demo-row]')];
  function filterDemo() {
    const query = search.value.trim().toLocaleLowerCase();
    let count = 0;
    rows.forEach(row => {
      row.hidden = !(row.textContent.toLocaleLowerCase().includes(query) && (filter.value === 'all' || row.dataset.status === filter.value));
      if (!row.hidden) count++;
    });
    document.querySelector('#demo-count').textContent = `${count} of ${rows.length} components`;
    document.querySelector('.demo-table').hidden = count === 0;
    document.querySelector('#demo-empty').hidden = count !== 0;
  }
  function resetDemo() {
    search.value = '';
    filter.value = 'all';
    filterDemo();
    search.focus();
  }
  search.addEventListener('input', filterDemo);
  filter.addEventListener('change', filterDemo);
  document.querySelector('#demo-reset').addEventListener('click', resetDemo);
  document.querySelector('#demo-empty-reset').addEventListener('click', resetDemo);
  demoControls.hidden = false;
}

document.querySelectorAll('[data-tabs]').forEach(group => {
  const tabList = group.querySelector('.tab-buttons');
  const tabs = [...tabList.querySelectorAll('[data-tab]')];
  const panels = [...group.querySelectorAll('[data-panel]')];
  tabList.setAttribute('role', 'tablist');
  function select(tab, focus = false) {
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      item.classList.toggle('selected', active);
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.panel !== tab.dataset.tab; });
    if (focus) tab.focus();
  }
  tabs.forEach(tab => {
    tab.setAttribute('role', 'tab');
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      let index = tabs.indexOf(tab);
      if (['ArrowRight', 'ArrowDown'].includes(event.key)) index = (index + 1) % tabs.length;
      else if (['ArrowLeft', 'ArrowUp'].includes(event.key)) index = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = tabs.length - 1;
      else return;
      event.preventDefault();
      select(tabs[index], true);
    });
  });
  panels.forEach(panel => {
    panel.setAttribute('role', 'tabpanel');
    panel.tabIndex = 0;
  });
  select(tabs[0]);
  group.classList.add('tabs-ready');
});


const dialog = document.querySelector('#award-dialog');
if (dialog && typeof dialog.showModal === 'function') {
  let opener;
  document.querySelectorAll('[data-award]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const template = document.getElementById(`award-template-${link.dataset.award}`);
      document.querySelector('#award-dialog-content').replaceChildren(template.content.cloneNode(true));
      opener = link;
      dialog.showModal();
      document.body.classList.add('modal-open');
      dialog.querySelector('.dialog-close').focus();
    });
  });
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]')];
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    opener?.focus({ preventScroll: true });
  });
}

const copyButton = document.querySelector('.copy-email');
if (copyButton && navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      notify('Email address copied. Looking forward to the conversation.');
    } catch (error) {
      console.error('Email copy failed:', error);
      notify('Clipboard access was blocked. Select the visible email address to copy it, or click it to open your email app.', true);
    }
  });
}

document.querySelectorAll('a[download]').forEach(link => {
  link.addEventListener('click', async event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.getAttribute('aria-busy') === 'true') return;
    const label = link.innerHTML;
    link.setAttribute('aria-busy', 'true');
    link.textContent = 'Preparing PDF...';
    try {
      const response = await fetch(link.href);
      if (!response.ok) throw new Error(`Resume request returned HTTP ${response.status}`);
      const blob = await response.blob();
      if (!blob.type.includes('application/pdf') || await blob.slice(0, 5).text() !== '%PDF-') throw new Error('The resume response is not a PDF.');
      const url = URL.createObjectURL(blob);
      const download = document.createElement('a');
      download.href = url;
      download.download = 'Hashir-Nihal-Resume.pdf';
      document.body.append(download);
      download.click();
      download.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      notify('Your resume download has started.');
    } catch (error) {
      console.error('Resume download failed:', error);
      notify('The resume could not be downloaded. Please try again, or read it online.', true, true);
    } finally {
      link.innerHTML = label;
      link.removeAttribute('aria-busy');
    }
  });
});

document.querySelectorAll('img').forEach(image => {
  function imageError() {
    console.error(`Image could not be loaded: ${image.currentSrc || image.src}`);
    image.hidden = true;
    const fallback = document.createElement('p');
    fallback.className = 'image-error';
    fallback.textContent = `${image.alt || 'Image'} - image unavailable.`;
    image.closest('picture, figure')?.append(fallback);
  }
  image.addEventListener('error', imageError, { once: true });
  if (image.complete && image.naturalWidth === 0) imageError();
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window) {
  const sections = [...document.querySelectorAll('main > section[id], main > .section[id]')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting && !reducedMotion.matches) entry.target.classList.add('in-view');
    }
    const active = sections.find(section => {
      const rect = section.getBoundingClientRect();
      return rect.top < innerHeight * 0.5 && rect.bottom > innerHeight * 0.3;
    });
    navigation.querySelectorAll('a').forEach(link => {
      if (active && link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-15% 0px -40% 0px' });
  sections.forEach(section => observer.observe(section));
}

const progress = document.querySelector('.scroll-progress');
let framePending = false;
function updateProgress() {
  const range = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${range > 0 ? Math.min(scrollY / range, 1) : 0})`;
  framePending = false;
}
document.addEventListener('scroll', () => {
  if (!framePending) { framePending = true; requestAnimationFrame(updateProgress); }
}, { passive: true });
updateProgress();
document.documentElement.classList.add('js');
