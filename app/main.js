// StatAtlas router: hash routes, one render at a time, no network.
//   #/                          home: search, rankings, indicator tiles
//   #/country/<CODE>?year=YYYY  one country's profile and trends
//   #/indicator/<id>            one indicator, ranked across countries
//   #/compare?countries=A,B     side-by-side comparison
//   #/about                     sources and methods
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { COUNTRIES, countryByCode, indicatorById } from './data.js';
import { aboutView, compareView, countryView, homeView, indicatorView, missingView } from './views.js';

const app = document.getElementById('app');

// Small page state that lives for the session: the home search and ranking,
// and the compare page's picks.
const state = {
  query: '',
  sortIndicator: 'gdp',
  sortDir: 'desc',
  compareCountries: ['ID', 'US'],
  compareIndicator: 'gdp-per-capita',
};

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const query = new URLSearchParams(queryPart ?? '');
  return { path: pathPart, query };
}

function render() {
  window.__shotReady = false;
  const { path, query } = parseHash();
  const countryMatch = path.match(/^\/country\/([A-Za-z]{2})$/);
  const indicatorMatch = path.match(/^\/indicator\/([a-z-]+)$/);
  if (path === '/' || path === '') {
    document.title = 'StatAtlas — National statistics, plainly told';
    app.innerHTML = homeView(state);
    wireHome();
  } else if (countryMatch) {
    const country = countryByCode(countryMatch[1]);
    if (!country) {
      document.title = 'Not found | StatAtlas';
      app.innerHTML = missingView(path);
    } else {
      const year = Number(query.get('year') ?? 2023);
      document.title = `${country.name} statistics | StatAtlas`;
      app.innerHTML = countryView(country, year);
    }
  } else if (indicatorMatch) {
    const indicator = indicatorById(indicatorMatch[1]);
    if (!indicator) {
      document.title = 'Not found | StatAtlas';
      app.innerHTML = missingView(path);
    } else {
      document.title = `${indicator.name} | StatAtlas`;
      app.innerHTML = indicatorView(indicator);
    }
  } else if (path === '/compare') {
    const codes = (query.get('countries') ?? '').split(',').filter(Boolean);
    if (codes.length) state.compareCountries = codes;
    const ind = query.get('indicator');
    if (ind && indicatorById(ind)) state.compareIndicator = ind;
    document.title = 'Compare countries | StatAtlas';
    app.innerHTML = compareView({ countries: state.compareCountries, indicator: state.compareIndicator });
    wireCompare();
  } else if (path === '/about') {
    document.title = 'Sources & methods | StatAtlas';
    app.innerHTML = aboutView();
  } else {
    document.title = 'Not found | StatAtlas';
    app.innerHTML = missingView(path);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Home controls: live search (keeps the caret where the typist left it)
// and the ranking selects.
function wireHome() {
  const search = document.getElementById('country-search');
  if (search) {
    search.addEventListener('input', () => {
      state.query = search.value;
      const caret = search.selectionStart;
      render();
      const again = document.getElementById('country-search');
      if (again) {
        again.focus();
        again.setSelectionRange(caret, caret);
      }
    });
  }
  const rankSelect = document.getElementById('rank-indicator');
  if (rankSelect) {
    rankSelect.addEventListener('change', () => {
      state.sortIndicator = rankSelect.value;
      render();
    });
  }
  const dirSelect = document.getElementById('rank-dir');
  if (dirSelect) {
    dirSelect.addEventListener('change', () => {
      state.sortDir = dirSelect.value;
      render();
    });
  }
}

// Compare controls: checkboxes and the indicator select rewrite the hash,
// so a comparison can be shared as a link.
function wireCompare() {
  const boxes = document.querySelectorAll('[data-compare]');
  boxes.forEach((box) => {
    box.addEventListener('change', () => {
      const picked = [...document.querySelectorAll('[data-compare]:checked')].map((b) => b.dataset.compare);
      state.compareCountries = picked.slice(0, 4);
      location.hash = `#/compare?countries=${state.compareCountries.join(',')}&indicator=${state.compareIndicator}`;
    });
  });
  const select = document.getElementById('compare-indicator');
  if (select) {
    select.addEventListener('change', () => {
      state.compareIndicator = select.value;
      location.hash = `#/compare?countries=${state.compareCountries.join(',')}&indicator=${state.compareIndicator}`;
    });
  }
}

window.addEventListener('hashchange', render);
render();

// Keep the country list honest for the compare page's default pair.
if (!COUNTRIES.some((c) => c.code === 'ID') || !COUNTRIES.some((c) => c.code === 'US')) {
  state.compareCountries = COUNTRIES.slice(0, 2).map((c) => c.code);
}
