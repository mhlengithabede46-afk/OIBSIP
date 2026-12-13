window.Theme = {
  init() {
    const stored = Storage.get(CONFIG.THEME_KEY, null);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored || (prefersDark ? 'dark' : 'light');
    this.apply(theme);
    return theme === 'dark';
  },
  apply(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  },
  set(theme) {
    this.apply(theme);
    Storage.set(CONFIG.THEME_KEY, theme);
  },
  toggle() {
    const isDark = document.documentElement.classList.contains('dark');
    this.set(isDark ? 'light' : 'dark');
    return !isDark;
  },
};
Theme.init();