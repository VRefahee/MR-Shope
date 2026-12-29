window.MRShope = window.MRShope || {};

window.MRShope.parseHash = function (override) {
  const raw = (override || window.location.hash || '#/').replace(/^#/, '');
  const parts = raw.split('?');
  const path = parts[0] || '/';
  const query = {};
  if (parts[1]) {
    parts[1].split('&').forEach(function (kv) {
      const pair = kv.split('=');
      if (pair[0]) query[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1] || '');
    });
  }
  return { path: path, query: query };
};

window.MRShope.route = function (overrideHash) {
  const parsed = window.MRShope.parseHash(overrideHash);
  const path = parsed.path;
  const query = parsed.query;
  const app = document.getElementById('app');
  if (!app) return;

  let html = '';
  if (path === '/' || path === '') {
    html = window.MRShope.pages.home();
  } else if (path === '/shop') {
    html = window.MRShope.pages.shop(query);
  } else if (path.indexOf('/product/') === 0) {
    html = window.MRShope.pages.product(path.replace('/product/', ''));
  } else if (path === '/cart') {
    html = window.MRShope.pages.cart();
  } else if (path === '/wholesale') {
    html = window.MRShope.pages.wholesale();
  } else if (path === '/ai') {
    html = window.MRShope.pages.ai();
  } else if (path === '/admin') {
    html = window.MRShope.pages.admin();
  } else if (path === '/auth') {
    html = window.MRShope.pages.auth();
  } else {
    html = window.MRShope.pages.home();
  }

  app.innerHTML = html;
  if (!overrideHash) window.scrollTo({ top: 0, behavior: 'auto' });
};

window.addEventListener('hashchange', function () {
  window.MRShope.route();
});

document.addEventListener('DOMContentLoaded', function () {
  window.MRShope.applyLocale(window.MRShope.state.lang);
  window.MRShope.renderChrome();
  window.MRShope.route();
});
