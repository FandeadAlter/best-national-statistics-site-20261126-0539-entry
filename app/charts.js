// Hand-drawn SVG charts for StatAtlas. No chart library: each chart is a
// plain function from numbers to an SVG string, so the pages stay light and
// the charts render identically on desktop and phone.

import { YEARS } from './data.js';
import { formatNumber } from './format.js';

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// A line chart of one series over YEARS. Returns an <svg> string with axis
// labels, gridlines, dots and a value label on the first and last points.
export function lineChart(values, { colour = '#0e7c6b', label = '', decimals = 0, width = 640, height = 260 } = {}) {
  const padL = 64;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.12;
  const hi = max + span * 0.12;
  const x = (i) => padL + (i / (values.length - 1)) * innerW;
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * innerH;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const gv = lo + (hi - lo) * f;
    const gy = y(gv);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="#e3ddd2" stroke-width="1"/><text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6b655a">${formatNumber(gv, decimals)}</text>`;
  }).join('');
  const yearLabels = YEARS.map(
    (yr, i) => `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b655a">${yr}</text>`,
  ).join('');
  const dots = values
    .map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="${colour}"><title>${YEARS[i]}: ${formatNumber(v, decimals)}</title></circle>`)
    .join('');
  const first = `<text x="${x(0).toFixed(1)}" y="${(y(values[0]) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1a2b3c">${formatNumber(values[0], decimals)}</text>`;
  const last = `<text x="${x(values.length - 1).toFixed(1)}" y="${(y(values[values.length - 1]) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1a2b3c">${formatNumber(values[values.length - 1], decimals)}</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escape(label)} trend 2019 to 2023" class="chart">${grid}<polyline points="${points}" fill="none" stroke="${colour}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}${first}${last}${yearLabels}</svg>`;
}

// Horizontal bars ranking labelled items by value. `items` is
// [{ label, value, colour }]; the longest bar fills the track.
export function barChart(items, { decimals = 0, prefix = '', suffix = '', width = 640 } = {}) {
  const rowH = 34;
  const labelW = 110;
  const valueW = 92;
  const height = items.length * rowH + 8;
  const max = Math.max(...items.map((i) => i.value)) || 1;
  const barMax = width - labelW - valueW - 12;
  const rows = items
    .map((item, i) => {
      const y = 8 + i * rowH;
      const w = Math.max(2, (item.value / max) * barMax);
      return `<text x="0" y="${y + 15}" font-size="13" fill="#1a2b3c">${escape(item.label)}</text><rect x="${labelW}" y="${y}" width="${w.toFixed(1)}" height="20" rx="4" fill="${item.colour}"><title>${escape(item.label)}: ${prefix}${formatNumber(item.value, decimals)}${suffix}</title></rect><text x="${labelW + w + 8}" y="${y + 15}" font-size="13" font-weight="700" fill="#1a2b3c">${prefix}${formatNumber(item.value, decimals)}${suffix}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Ranked bars" class="chart">${rows}</svg>`;
}

// Small grouped bars for the compare page: one group per country, one bar
// per selected indicator is too busy, so this draws one indicator across
// the chosen countries as vertical columns.
export function columnChart(items, { decimals = 0, prefix = '', suffix = '', width = 640, height = 200 } = {}) {
  const padB = 34;
  const padT = 26;
  const innerH = height - padT - padB;
  const max = Math.max(...items.map((i) => i.value)) || 1;
  const slot = width / items.length;
  const barW = Math.min(64, slot * 0.55);
  const cols = items
    .map((item, i) => {
      const h = Math.max(3, (item.value / max) * innerH);
      const cx = slot * i + slot / 2;
      return `<rect x="${(cx - barW / 2).toFixed(1)}" y="${(padT + innerH - h).toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="4" fill="${item.colour}"><title>${escape(item.label)}: ${prefix}${formatNumber(item.value, decimals)}${suffix}</title></rect><text x="${cx.toFixed(1)}" y="${(padT + innerH - h - 8).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1a2b3c">${prefix}${formatNumber(item.value, decimals)}${suffix}</text><text x="${cx.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="#1a2b3c">${escape(item.label)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Comparison columns" class="chart"><line x1="0" y1="${padT + innerH}" x2="${width}" y2="${padT + innerH}" stroke="#d8d2c6" stroke-width="1"/>${cols}</svg>`;
}
