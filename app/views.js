// Page templates for StatAtlas. Each view is a pure function from data and
// the page's small state to an HTML string; main.js renders it and wires the
// controls. Every figure shown carries its source and year.

import { COUNTRIES, INDICATORS, YEARS, changeSince, indicatorById, valueAt } from './data.js';
import { formatChange, formatCompact, formatNumber, formatValue, seriesRange } from './format.js';
import { barChart, columnChart, lineChart } from './charts.js';

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function countryCard(c) {
  const year = 2023;
  return `<article class="card">
  <a class="card-link" href="#/country/${c.code}">
    <span class="swatch" style="background:${c.colour}" aria-hidden="true"></span>
    <h3>${escape(c.name)}</h3>
    <p class="muted">${escape(c.region)} · ${escape(c.income)}</p>
    <dl class="mini-stats">
      <div><dt>Population</dt><dd>${formatCompact(valueAt(c, 'population', year))}</dd></div>
      <div><dt>GDP</dt><dd>${formatValue(indicatorById('gdp'), valueAt(c, 'gdp', year))}</dd></div>
      <div><dt>Life expectancy</dt><dd>${formatValue(indicatorById('life-expectancy'), valueAt(c, 'life-expectancy', year))}</dd></div>
    </dl>
    <span class="more">Country profile &rarr;</span>
  </a>
</article>`;
}

function rankRows(indicator, descending) {
  const rows = [...COUNTRIES]
    .map((c) => ({ country: c, value: valueAt(c, indicator.id, 2023) }))
    .sort((a, b) => (descending ? b.value - a.value : a.value - b.value));
  return rows
    .map(
      (r, i) => `<tr>
  <td>${i + 1}</td>
  <td><a href="#/country/${r.country.code}">${escape(r.country.name)}</a></td>
  <td class="num">${formatValue(indicator, r.value)}</td>
  <td class="num">${formatChange(changeSince(r.country, indicator.id))}</td>
</tr>`,
    )
    .join('');
}

export function homeView(state) {
  const query = (state.query ?? '').trim().toLowerCase();
  const shown = COUNTRIES.filter(
    (c) =>
      !query ||
      c.name.toLowerCase().includes(query) ||
      c.capital.toLowerCase().includes(query) ||
      c.region.toLowerCase().includes(query),
  );
  const sortIndicator = indicatorById(state.sortIndicator ?? 'gdp') ?? indicatorById('gdp');
  const descending = state.sortDir !== 'asc';
  const totalPop = COUNTRIES.reduce((s, c) => s + valueAt(c, 'population', 2023), 0);
  const totalGdp = COUNTRIES.reduce((s, c) => s + valueAt(c, 'gdp', 2023), 0);
  const cards = shown.length
    ? shown.map(countryCard).join('')
    : `<p class="empty">No country matches “${escape(state.query)}”. Try a name, a capital or a region.</p>`;
  const indicatorTiles = INDICATORS.map(
    (ind) => `<a class="tile" href="#/indicator/${ind.id}">
  <strong>${escape(ind.short)}</strong>
  <span>${escape(ind.name)} · ${escape(ind.unit)}</span>
</a>`,
  ).join('');
  return `<section class="hero">
  <p class="kicker">Eight countries · Six indicators · ${seriesRange()}</p>
  <h1>National statistics, plainly told.</h1>
  <p class="lede">Real figures from the World Bank’s World Development Indicators — population, GDP, income, health, jobs and Internet use — for eight countries, with charts, rankings and side-by-side comparisons. Every figure names its source and its year.</p>
  <p class="hero-stats"><strong>${formatCompact(totalPop)}</strong> people in these eight countries · <strong>$${formatNumber(totalGdp)} bn</strong> combined GDP (2023)</p>
  <p><a class="button" href="#/compare">Compare countries</a> <a class="button secondary" href="#/about">Sources &amp; methods</a></p>
</section>

<section>
  <h2>Countries</h2>
  <p class="muted">Search by name, capital or region — or open a profile for the full five-year story.</p>
  <label class="search-label" for="country-search">Search countries</label>
  <input id="country-search" type="search" placeholder="Try “India”, “Berlin” or “Africa”…" value="${escape(state.query ?? '')}" autocomplete="off">
  <div class="cards">${cards}</div>
</section>

<section>
  <h2>Rankings, 2023</h2>
  <p class="muted">Pick an indicator to re-rank all eight countries. The last column is the change from 2019 to 2023.</p>
  <p class="rank-controls">
    <label for="rank-indicator">Rank by</label>
    <select id="rank-indicator">${INDICATORS.map((ind) => `<option value="${ind.id}"${ind.id === sortIndicator.id ? ' selected' : ''}>${escape(ind.name)}</option>`).join('')}</select>
    <label for="rank-dir">Order</label>
    <select id="rank-dir"><option value="desc"${descending ? ' selected' : ''}>Highest first</option><option value="asc"${!descending ? ' selected' : ''}>Lowest first</option></select>
  </p>
  <table class="data-table">
    <thead><tr><th>#</th><th>Country</th><th class="num">${escape(sortIndicator.name)} (2023)</th><th class="num">Change 2019–23</th></tr></thead>
    <tbody>${rankRows(sortIndicator, descending)}</tbody>
  </table>
  <p class="source-note">Source: World Bank World Development Indicators, indicator ${escape(sortIndicator.code)}, accessed 28 Nov 2026.</p>
</section>

<section>
  <h2>Indicators</h2>
  <p class="muted">Six measures, each with its own page: a definition, a ranked chart and the full 2019–2023 table.</p>
  <div class="tiles">${indicatorTiles}</div>
</section>`;
}

function yearButtons(country, year) {
  return YEARS.map(
    (y) => `<a class="year-btn${y === year ? ' active' : ''}" href="#/country/${country.code}?year=${y}" aria-current="${y === year ? 'true' : 'false'}">${y}</a>`,
  ).join('');
}

function statCard(indicator, country, year) {
  const value = valueAt(country, indicator.id, year);
  const change = changeSince(country, indicator.id);
  return `<div class="stat-card">
  <h3><a href="#/indicator/${indicator.id}">${escape(indicator.name)}</a></h3>
  <p class="big">${formatValue(indicator, value)}</p>
  <p class="muted">${escape(indicator.unit)} · ${year}</p>
  <p class="muted">5-year change: <strong>${formatChange(change)}</strong></p>
</div>`;
}

export function countryView(country, year) {
  const safeYear = YEARS.includes(year) ? year : 2023;
  const rows = INDICATORS.map((ind) => {
    const series = YEARS.map((y) => valueAt(country, ind.id, y));
    return `<tr><th scope="row"><a href="#/indicator/${ind.id}">${escape(ind.name)}</a><br><span class="muted small">${escape(ind.code)}</span></th>${series.map((v) => `<td class="num">${formatValue(ind, v)}</td>`).join('')}</tr>`;
  }).join('');
  const gdpInd = indicatorById('gdp');
  const popInd = indicatorById('population');
  return `<p class="crumbs"><a href="#/">&larr; All countries</a></p>
<header class="country-head">
  <span class="swatch big" style="background:${country.colour}" aria-hidden="true"></span>
  <div>
    <h1>${escape(country.name)}</h1>
    <p class="muted">Capital ${escape(country.capital)} · ${escape(country.region)} · ${escape(country.income)}</p>
  </div>
</header>
<p>${escape(country.note)}</p>

<section>
  <h2>Key figures, <span id="year-label">${safeYear}</span></h2>
  <p class="muted">Choose a year — the cards below update.</p>
  <p class="year-row" role="group" aria-label="Choose a year">${yearButtons(country, safeYear)}</p>
  <div class="stat-grid">${INDICATORS.map((ind) => statCard(ind, country, safeYear)).join('')}</div>
</section>

<section>
  <h2>Five-year trends</h2>
  <div class="chart-pair">
    <figure><figcaption>GDP, current US$ billion, ${seriesRange()}</figcaption>${lineChart(country.gdp, { colour: country.colour, label: `${country.name} GDP`, decimals: 0 })}</figure>
    <figure><figcaption>Population, ${seriesRange()}</figcaption>${lineChart(country.population, { colour: country.colour, label: `${country.name} population`, decimals: 0 })}</figure>
  </div>
  <p class="source-note">Charts drawn from the table below. GDP in current US dollars; population is the mid-year estimate.</p>
</section>

<section>
  <h2>Full data, ${seriesRange()}</h2>
  <div class="table-wrap"><table class="data-table wide">
    <thead><tr><th>Indicator</th>${YEARS.map((y) => `<th class="num">${y}</th>`).join('')}</tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <p class="source-note">Source: World Bank World Development Indicators (api.worldbank.org), accessed 28 Nov 2026. Figures are published WDI values; “—” would mark a missing value — this set has none.</p>
  <p><a class="button" href="#/compare?countries=${country.code}">Compare ${escape(country.name)} with others</a></p>
</section>`;
}

export function indicatorView(indicator) {
  const ranked = [...COUNTRIES]
    .map((c) => ({ label: c.name, value: valueAt(c, indicator.id, 2023), colour: c.colour }))
    .sort((a, b) => b.value - a.value);
  const rows = COUNTRIES.map((c) => {
    const series = YEARS.map((y) => valueAt(c, indicator.id, y));
    return `<tr><th scope="row"><a href="#/country/${c.code}">${escape(c.name)}</a></th>${series.map((v) => `<td class="num">${formatValue(indicator, v)}</td>`).join('')}<td class="num">${formatChange(changeSince(c, indicator.id))}</td></tr>`;
  }).join('');
  return `<p class="crumbs"><a href="#/">&larr; All indicators</a></p>
<h1>${escape(indicator.name)}</h1>
<p class="lede">${escape(indicator.blurb)}</p>
<p class="muted">World Bank indicator <strong>${escape(indicator.code)}</strong> · unit: ${escape(indicator.unit)} · ${seriesRange()}</p>

<section>
  <h2>Ranked, 2023</h2>
  ${barChart(ranked, { decimals: indicator.decimals, prefix: indicator.kind === 'money' || indicator.kind === 'money-bn' ? '$' : '', suffix: indicator.kind === 'percent' ? '%' : indicator.kind === 'years' ? ' yrs' : '' })}
</section>

<section>
  <h2>All countries, ${seriesRange()}</h2>
  <div class="table-wrap"><table class="data-table wide">
    <thead><tr><th>Country</th>${YEARS.map((y) => `<th class="num">${y}</th>`).join('')}<th class="num">Change</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <p class="source-note">Source: World Bank World Development Indicators, indicator ${escape(indicator.code)}, accessed 28 Nov 2026.</p>
</section>`;
}

export function compareView(state) {
  const picked = (state.countries ?? ['ID', 'US'])
    .map((code) => COUNTRIES.find((c) => c.code === code))
    .filter(Boolean)
    .slice(0, 4);
  const indicator = indicatorById(state.indicator ?? 'gdp-per-capita') ?? indicatorById('gdp-per-capita');
  const boxes = COUNTRIES.map((c) => {
    const checked = picked.some((p) => p.code === c.code);
    return `<label class="check"><input type="checkbox" data-compare="${c.code}"${checked ? ' checked' : ''}> ${escape(c.name)}</label>`;
  }).join('');
  const items = picked.map((c) => ({ label: c.name, value: valueAt(c, indicator.id, 2023), colour: c.colour }));
  const rows = INDICATORS.map((ind) => {
    const cells = picked.map((c) => `<td class="num">${formatValue(ind, valueAt(c, ind.id, 2023))}</td>`).join('');
    return `<tr><th scope="row"><a href="#/indicator/${ind.id}">${escape(ind.name)}</a></th>${cells}</tr>`;
  }).join('');
  const headCells = picked.map((c) => `<th class="num"><a href="#/country/${c.code}">${escape(c.name)}</a></th>`).join('');
  return `<h1>Compare countries</h1>
<p class="lede">Pick two to four countries and one indicator. The chart and the table update together — everything shown is the 2023 published figure unless a row says otherwise.</p>
<section>
  <h2>1 · Choose countries (up to 4)</h2>
  <div class="checks" id="compare-countries">${boxes}</div>
  <p class="muted" id="compare-hint">${picked.length < 2 ? 'Pick at least two countries to compare.' : `${picked.length} selected.`}</p>
</section>
<section>
  <h2>2 · Choose an indicator</h2>
  <p><label for="compare-indicator">Indicator</label>
  <select id="compare-indicator">${INDICATORS.map((ind) => `<option value="${ind.id}"${ind.id === indicator.id ? ' selected' : ''}>${escape(ind.name)} (${escape(ind.unit)})</option>`).join('')}</select></p>
  ${picked.length >= 2 ? `<div class="chart-narrow">${columnChart(items, { decimals: indicator.decimals, prefix: indicator.kind === 'money' || indicator.kind === 'money-bn' ? '$' : '', suffix: indicator.kind === 'percent' ? '%' : '' })}</div>` : '<p class="empty">Select at least two countries to see the chart.</p>'}
</section>
<section>
  <h2>All indicators, 2023</h2>
  <div class="table-wrap"><table class="data-table">
    <thead><tr><th>Indicator</th>${headCells}</tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <p class="source-note">Source: World Bank World Development Indicators, accessed 28 Nov 2026. GDP in current US dollars.</p>
</section>`;
}

export function aboutView() {
  const rows = INDICATORS.map(
    (ind) => `<tr><th scope="row">${escape(ind.name)}</th><td>${escape(ind.code)}</td><td>${escape(ind.unit)}</td><td class="num">${seriesRange()}</td></tr>`,
  ).join('');
  return `<h1>Sources &amp; methods</h1>
<p class="lede">StatAtlas is a small, independent statistics site. It is not affiliated with the World Bank; it republishes that bank’s published figures with their codes, so anyone can check them.</p>
<section>
  <h2>Where the numbers come from</h2>
  <p>Every figure on this site is a published value from the World Bank’s <strong>World Development Indicators</strong> (WDI), fetched from the World Bank API (api.worldbank.org) on 28 November 2026; the dataset was last updated on 11 November 2026. No figure is estimated, modelled or invented by this site — the only arithmetic done here is formatting, ranking and the five-year percentage change shown beside each series.</p>
  <div class="table-wrap"><table class="data-table">
    <thead><tr><th>Indicator</th><th>WDI code</th><th>Unit</th><th class="num">Years</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <p>To verify any number, ask the World Bank API for the same indicator and country, for example the population series for the eight countries at <code>api.worldbank.org/v2/country/ID;US;CN;IN;JP;DE;BR;NG/indicator/SP.POP.TOTL?format=json&amp;date=2019:2023</code>.</p>
</section>
<section>
  <h2>How to read the site</h2>
  <ul>
    <li><strong>Country profiles</strong> give the key figures for a chosen year, two five-year trend charts and the full 2019–2023 table.</li>
    <li><strong>Indicator pages</strong> define the measure, rank all eight countries for 2023 and show every year.</li>
    <li><strong>Compare</strong> puts two to four countries side by side on any indicator.</li>
    <li><strong>Change 2019–23</strong> is (2023 − 2019) ÷ 2019, in percent.</li>
  </ul>
</section>
<section>
  <h2>Coverage and limits</h2>
  <p>Eight countries were chosen to span regions and income levels: Brazil, China, Germany, India, Indonesia, Japan, Nigeria and the United States. Figures are in current US dollars where money is shown, so exchange-rate moves affect the dollar figures — Japan’s GDP in dollars fell after 2021 even though its economy did not shrink by the same amount. Life expectancy and unemployment carry the definitions of their WDI series; unemployment is the modelled ILO estimate. The site works entirely offline: all data, charts and styles ship with its own files, and it makes no network request.</p>
  <p><a href="#/">Back to the countries</a></p>
</section>`;
}

export function missingView(path) {
  return `<h1>Page not found</h1>
<p>There is no page at “${escape(path)}” on StatAtlas.</p>
<p><a href="#/">See all countries</a> · <a href="#/compare">Compare countries</a> · <a href="#/about">Sources &amp; methods</a></p>`;
}
