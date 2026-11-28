// StatAtlas data: real figures from the World Bank's World Development
// Indicators (WDI), fetched from the World Bank API on 28 Nov 2026
// (api.worldbank.org, dataset last updated 2026-11-11). Every number below
// is a published WDI value for 2019-2023; nothing here is estimated by us.
// Indicators: SP.POP.TOTL (population), NY.GDP.MKTP.CD (GDP, current US$),
// NY.GDP.PCAP.CD (GDP per capita, current US$), SP.DYN.LE00.IN (life
// expectancy at birth, years), SL.UEM.TOTL.ZS (unemployment, % of labour
// force, modelled ILO estimate), IT.NET.USER.ZS (individuals using the
// Internet, % of population). GDP is stored in billions of US dollars.

export const YEARS = [2019, 2020, 2021, 2022, 2023];

export const INDICATORS = [
  {
    id: 'population',
    code: 'SP.POP.TOTL',
    name: 'Population',
    short: 'Population',
    unit: 'people',
    kind: 'count',
    decimals: 0,
    blurb:
      'How many people live in the country. India passed China as the most populous country during this window; Japan is the only one of the eight shrinking every year.',
  },
  {
    id: 'gdp',
    code: 'NY.GDP.MKTP.CD',
    name: 'Gross domestic product',
    short: 'GDP',
    unit: 'US$ billion',
    kind: 'money-bn',
    decimals: 0,
    blurb:
      'The value of everything produced in a year, in current US dollars. The United States is about one and a half times China; Nigeria is the smallest economy of the eight.',
  },
  {
    id: 'gdp-per-capita',
    code: 'NY.GDP.PCAP.CD',
    name: 'GDP per capita',
    short: 'GDP per person',
    unit: 'US$',
    kind: 'money',
    decimals: 0,
    blurb:
      'GDP divided by population: a rough gauge of average income. The gap is wide — about $82,600 in the United States against about $2,100 in Nigeria in 2023.',
  },
  {
    id: 'life-expectancy',
    code: 'SP.DYN.LE00.IN',
    name: 'Life expectancy at birth',
    short: 'Life expectancy',
    unit: 'years',
    kind: 'years',
    decimals: 1,
    blurb:
      'How long a newborn could expect to live if death rates stayed as they are. The pandemic dip is visible: Indonesia fell to 67.5 years in 2021 before recovering.',
  },
  {
    id: 'unemployment',
    code: 'SL.UEM.TOTL.ZS',
    name: 'Unemployment rate',
    short: 'Unemployment',
    unit: '% of labour force',
    kind: 'percent',
    decimals: 1,
    blurb:
      'Share of the labour force without work but available and looking, modelled ILO estimate. Brazil peaked near 13.7% in 2020; Japan stayed near 2.6%.',
  },
  {
    id: 'internet',
    code: 'IT.NET.USER.ZS',
    name: 'People using the Internet',
    short: 'Internet use',
    unit: '% of population',
    kind: 'percent',
    decimals: 1,
    blurb:
      'Share of people who used the Internet in the last three months. India more than doubled, from 29.5% to 60.3%, in five years; the United States leads at 93.5%.',
  },
];

// Series are in YEARS order: [2019, 2020, 2021, 2022, 2023].
export const COUNTRIES = [
  {
    code: 'ID',
    name: 'Indonesia',
    capital: 'Jakarta',
    region: 'South-East Asia',
    income: 'Upper middle income',
    colour: '#c0392b',
    population: [272489381, 274814866, 276758053, 278830529, 281190067],
    gdp: [1119.1, 1059.05, 1186.51, 1319.1, 1371.17],
    'gdp-per-capita': [4107, 3854, 4287, 4731, 4876],
    'life-expectancy': [70.3, 68.8, 67.5, 70.9, 71.1],
    unemployment: [3.6, 4.3, 3.8, 3.5, 3.3],
    internet: [47.7, 53.7, 62.1, 66.5, 69.2],
    note: 'The world’s fourth most populous country. GDP per person rose from $4,107 to $4,876 in five years, and Internet use climbed from under half the population to more than two thirds.',
  },
  {
    code: 'US',
    name: 'United States',
    capital: 'Washington, D.C.',
    region: 'North America',
    income: 'High income',
    colour: '#1f4e79',
    population: [330226227, 331578104, 332100166, 333996304, 336755052],
    gdp: [21539.98, 21375.28, 23725.65, 26054.61, 27811.52],
    'gdp-per-capita': [65228, 64465, 71441, 78009, 82587],
    'life-expectancy': [78.8, 77.0, 76.3, 77.4, 78.4],
    unemployment: [3.7, 8.1, 5.3, 3.7, 3.6],
    internet: [89.4, 90.3, 91.3, 92.7, 93.5],
    note: 'The largest economy of the eight, at $27.8 trillion in 2023. Unemployment spiked to 8.1% in 2020 and came back to 3.6%; life expectancy is still below its 2019 level.',
  },
  {
    code: 'CN',
    name: 'China',
    capital: 'Beijing',
    region: 'East Asia',
    income: 'Upper middle income',
    colour: '#b03a2e',
    population: [1407745000, 1411100000, 1412360000, 1412175000, 1410710000],
    gdp: [14560.17, 14996.41, 18201.7, 18316.77, 18270.36],
    'gdp-per-capita': [10343, 10627, 12887, 12971, 12951],
    'life-expectancy': [77.9, 78.0, 78.1, 78.2, 78.0],
    unemployment: [4.6, 5.0, 4.6, 5.0, 4.7],
    internet: [64.1, 70.1, 73.1, 75.6, 90.6],
    note: 'Population peaked in 2021 and has edged down since. GDP per person passed $12,900, and reported Internet use jumped to 90.6% in 2023.',
  },
  {
    code: 'IN',
    name: 'India',
    capital: 'New Delhi',
    region: 'South Asia',
    income: 'Lower middle income',
    colour: '#7d6608',
    population: [1389030312, 1402617695, 1414203896, 1425423212, 1438069596],
    gdp: [2835.61, 2674.85, 3167.27, 3249.94, 3500.91],
    'gdp-per-capita': [2041, 1907, 2240, 2280, 2434],
    'life-expectancy': [70.7, 70.2, 67.3, 71.7, 72.0],
    unemployment: [6.5, 7.9, 6.4, 4.8, 4.2],
    internet: [29.5, 43.4, 49.3, 55.9, 60.3],
    note: 'The most populous country since 2023, adding about 49 million people in five years. The fastest Internet growth of the eight — and the deepest pandemic life-expectancy dip, to 67.3 years in 2021.',
  },
  {
    code: 'JP',
    name: 'Japan',
    capital: 'Tokyo',
    region: 'East Asia',
    income: 'High income',
    colour: '#6c3483',
    population: [126633000, 126261000, 125681593, 125124989, 124516650],
    gdp: [5245.76, 5189.2, 5225.93, 4447.98, 4384.85],
    'gdp-per-capita': [41425, 41099, 41581, 35548, 35215],
    'life-expectancy': [84.4, 84.6, 84.4, 84.0, 84.0],
    unemployment: [2.4, 2.8, 2.8, 2.6, 2.6],
    internet: [92.7, 90.2, 82.9, 84.9, 85.0],
    note: 'The longest-lived people of the eight, at 84.0 years, and the lowest unemployment. Population falls every year; GDP in dollars fell after 2021 as the yen weakened.',
  },
  {
    code: 'DE',
    name: 'Germany',
    capital: 'Berlin',
    region: 'Western Europe',
    income: 'High income',
    colour: '#2e4053',
    population: [83092962, 83160871, 83196078, 83177813, 83287273],
    gdp: [3959.89, 3941.4, 4355.25, 4201.02, 4562.21],
    'gdp-per-capita': [47656, 47395, 52349, 50507, 54777],
    'life-expectancy': [81.3, 81.0, 80.8, 80.6, 81.0],
    unemployment: [3.2, 3.9, 3.6, 3.1, 3.1],
    internet: [88.1, 89.8, 91.4, 91.6, 92.5],
    note: 'Europe’s largest economy in this set, at $4.56 trillion. Population is almost flat, life expectancy holds above 81 years, and 92.5% of people are online.',
  },
  {
    code: 'BR',
    name: 'Brazil',
    capital: 'Brasília',
    region: 'South America',
    income: 'Upper middle income',
    colour: '#1e8449',
    population: [207455459, 208660842, 209550294, 210306415, 211140729],
    gdp: [1873.29, 1476.11, 1670.65, 1951.92, 2191.13],
    'gdp-per-capita': [9030, 7074, 7973, 9281, 10378],
    'life-expectancy': [75.8, 74.5, 73.0, 74.9, 75.8],
    unemployment: [11.9, 13.7, 13.2, 9.2, 7.9],
    internet: [73.9, 81.3, 80.7, 80.5, 84.2],
    note: 'The sharpest recovery story: GDP per person fell to $7,074 in 2020 and is back above $10,300; unemployment more than halved from its 13.7% peak.',
  },
  {
    code: 'NG',
    name: 'Nigeria',
    capital: 'Abuja',
    region: 'West Africa',
    income: 'Lower middle income',
    colour: '#117864',
    population: [209485641, 213996181, 218529286, 223150896, 227882945],
    gdp: [668.22, 598.59, 609.15, 646.95, 487.39],
    'gdp-per-capita': [3190, 2797, 2787, 2899, 2139],
    'life-expectancy': [53.0, 53.1, 53.5, 54.1, 54.5],
    unemployment: [5.2, 5.7, 5.4, 3.8, 3.1],
    internet: [29.7, 31.9, 35.5, 39.1, 40.1],
    note: 'The fastest-growing population of the eight — up 18.4 million in five years — but the lowest life expectancy (54.5 years) and the lowest GDP per person, which fell to $2,139 in 2023.',
  },
];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code.toUpperCase()) ?? null;
}

export function indicatorById(id) {
  return INDICATORS.find((i) => i.id === id) ?? null;
}

export function yearIndex(year) {
  return YEARS.indexOf(year);
}

export function valueAt(country, indicatorId, year) {
  const i = yearIndex(year);
  return i === -1 ? null : country[indicatorId][i];
}

export function changeSince(country, indicatorId) {
  const series = country[indicatorId];
  const first = series[0];
  const last = series[series.length - 1];
  return ((last - first) / first) * 100;
}
