// Number formatting for StatAtlas: every figure on screen goes through here,
// so units and rounding stay consistent across pages.

export function formatNumber(value, decimals = 0) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Short human form for big counts: 1,438,069,596 -> "1.44 billion".
export function formatCompact(value) {
  const abs = Math.abs(value);
  if (abs >= 1e9) return `${(value / 1e9).toFixed(2)} billion`;
  if (abs >= 1e6) return `${(value / 1e6).toFixed(1)} million`;
  if (abs >= 1e3) return `${(value / 1e3).toFixed(1)} thousand`;
  return formatNumber(value);
}

// Format one indicator value with its unit, e.g. "$82,587" or "7.9%".
export function formatValue(indicator, value) {
  if (value === null || value === undefined) return '—';
  switch (indicator.kind) {
    case 'count':
      return formatNumber(value);
    case 'money-bn':
      return `$${formatNumber(value)} bn`;
    case 'money':
      return `$${formatNumber(value)}`;
    case 'years':
      return `${formatNumber(value, 1)} years`;
    case 'percent':
      return `${formatNumber(value, 1)}%`;
    default:
      return formatNumber(value, indicator.decimals);
  }
}

// Signed change over the five years, e.g. "+18.4%" or "-1.7%".
export function formatChange(pct) {
  const sign = pct > 0 ? '+' : '';
  return `${sign}${pct.toFixed(1)}%`;
}

// "2019–2023" style range label for the series.
export function seriesRange() {
  return '2019–2023';
}
