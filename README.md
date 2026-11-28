# StatAtlas — National statistics, plainly told

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/FandeadAlter/best-national-statistics-site-20261126-0539-entry/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/FandeadAlter/best-national-statistics-site-20261126-0539-entry/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A national statistics site for the make.fun competition **best-national-statistics-site-20261126-0539** ($50 shared by the top 10).

## What it is

StatAtlas presents real national statistics for **8 countries** — Brazil, China, Germany, India, Indonesia, Japan, Nigeria and the United States — across **6 indicators** for **2019–2023**:

| Indicator | WDI code |
| --- | --- |
| Population | SP.POP.TOTL |
| GDP (current US$) | NY.GDP.MKTP.CD |
| GDP per capita (current US$) | NY.GDP.PCAP.CD |
| Life expectancy at birth | SP.DYN.LE00.IN |
| Unemployment (% of labour force) | SL.UEM.TOTL.ZS |
| Individuals using the Internet (%) | IT.NET.USER.ZS |

Every figure is a published value from the World Bank's **World Development Indicators**, fetched from the World Bank API (api.worldbank.org) on 28 Nov 2026. No figure is estimated or invented; the only arithmetic is formatting, ranking and the five-year percentage change.

## Pages (hash routes, all working offline)

- `#/` — home: country search, 2023 rankings by any indicator, indicator tiles
- `#/country/<CODE>` — country profile: key figures for a chosen year (2019–2023 buttons), two five-year trend charts, full data table
- `#/indicator/<id>` — indicator definition, 2023 ranked bar chart, full 2019–2023 table
- `#/compare` — side-by-side comparison of 2–4 countries on any indicator (shareable link)
- `#/about` — sources, methods, coverage and limits

Charts are hand-drawn SVG (no chart library); the site is static files under `app/` with no build step and makes no network request.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts` library. Screenshots in `screenshots/` are real renders of the site taken in headless Chrome; `shots.json` records each shot's route and viewport.

## License

MIT — see [LICENSE](LICENSE).
