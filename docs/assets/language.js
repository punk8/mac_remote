(() => {
  const storageKey = 'velo-language';
  const fallback = navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}

  function setLanguage(language) {
    const root = document.documentElement;
    root.dataset.language = language;
    root.lang = language === 'zh' ? 'zh-Hans' : 'en';
    document.title = language === 'zh' ? root.dataset.titleZh : root.dataset.titleEn;
    document.querySelectorAll('button[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
  }

  const initial = saved === 'en' || saved === 'zh' ? saved : fallback;
  setLanguage(initial);
  document.addEventListener('DOMContentLoaded', () => {
    setLanguage(initial);
    document.querySelectorAll('button[data-language]').forEach(button => {
      button.addEventListener('click', () => {
        const language = button.dataset.language;
        setLanguage(language);
        try { localStorage.setItem(storageKey, language); } catch {}
      });
    });
  });
})();
