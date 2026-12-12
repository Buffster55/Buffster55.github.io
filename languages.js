/* Retain a shared section when switching languages. The links work without scripts. */
const localeLink = document.querySelector('[data-other-language]');
if (localeLink) {
  const page = new URL(localeLink.href);
  const syncLanguageLink = () => {
    page.hash = window.location.hash;
    localeLink.href = page.href;
  };
  syncLanguageLink();
  window.addEventListener('hashchange', syncLanguageLink);
}
