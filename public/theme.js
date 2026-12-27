try {
  const saved = localStorage.getItem('portfolio-theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
} catch (error) {
  console.warn('Theme preference could not be read:', error);
  window.portfolioThemeStorageError = true;
}
