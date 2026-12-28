(() => {
  const storageKey = 'snadech2-theme';
  const savedTheme = localStorage.getItem(storageKey);
  let theme = savedTheme === 'light' ? 'light' : 'dark';

  const sunIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>';
  const moonIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"></path></svg>';

  const applyTheme = (button) => {
    document.documentElement.dataset.theme = theme;
    const isArabic = document.documentElement.lang === 'ar';
    const label = theme === 'light'
      ? (isArabic ? 'التبديل إلى المظهر الداكن' : 'Passer au thème sombre')
      : (isArabic ? 'التبديل إلى المظهر الفاتح' : 'Passer au thème clair');
    button.setAttribute('aria-label', label);
    button.title = label;
    button.innerHTML = theme === 'light' ? moonIcon : sunIcon;
  };

  const installThemeToggle = () => {
    const actions = document.querySelector('header > div > div:last-child');
    if (!actions || actions.querySelector('.theme-toggle')) return;

    const button = document.createElement('button');
    button.className = 'theme-toggle';
    button.type = 'button';
    button.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(storageKey, theme);
      applyTheme(button);
    });

    const cartButton = [...actions.children].find(child => child.tagName === 'BUTTON');
    if (cartButton) actions.insertBefore(button, cartButton);
    else actions.append(button);
    applyTheme(button);
  };

  installThemeToggle();
  const observer = new MutationObserver(installThemeToggle);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  new MutationObserver(() => {
    const button = document.querySelector('.theme-toggle');
    if (button) applyTheme(button);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
