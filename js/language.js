const I18N = {
  en: {
    home: "Home", tools: "Tools", about: "About", contact: "Contact",
    hero_title: "Free Online Video Tools",
    hero_sub: "Download, inspect, convert and calculate — all in your browser.",
    search: "Search tools..."
  },
  ar: {
    home: "الرئيسية", tools: "الأدوات", about: "من نحن", contact: "اتصل بنا",
    hero_title: "أدوات فيديو مجانية عبر الإنترنت",
    hero_sub: "تنزيل، فحص، تحويل وحساب — كل ذلك في متصفحك.",
    search: "ابحث عن أداة..."
  }
};
function setLang(lang) {
  localStorage.setItem('cliptools-lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang] && I18N[lang][key]) el.textContent = I18N[lang][key];
  });
}
document.addEventListener('DOMContentLoaded', () => {
  const lang = localStorage.getItem('cliptools-lang') || 'en';
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.addEventListener('click', () => {
    const cur = (localStorage.getItem('cliptools-lang') || 'en');
    setLang(cur === 'en' ? 'ar' : 'en');
  });
  setLang(lang);
});
window.CLIPTOOLS_I18N = I18N;
window.setLang = setLang;
