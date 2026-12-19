// Choix de la langue des pages : français ou anglais (selon le navigateur, ou le bouton)
(function () {
  const saved = localStorage.getItem('langue-site');
  let lang = saved || (navigator.language || 'fr').slice(0, 2);
  if (lang !== 'fr') lang = 'en';
  function apply(l) {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll('[data-lang]').forEach((el) => {
      el.hidden = el.dataset.lang !== l;
    });
    document.querySelectorAll('.langs button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.set === l));
    });
    try { localStorage.setItem('langue-site', l); } catch (e) {}
  }
  window.pageLang = () => lang;
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.langs button').forEach((b) =>
      b.addEventListener('click', () => apply(b.dataset.set))
    );
    apply(lang);
  });
})();
