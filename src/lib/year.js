// The year whose rules the whole site applies: figures, texts and titles.
//
// To move the site to a new year: check the pending items of that year in params.js against the BOE,
// change DEFAULT_YEAR below, run `npm test` and `npm run build`, and publish.
//
// To preview another year without touching anything: set the QUANT_YEAR environment variable for one
// build (PowerShell: `$env:QUANT_YEAR = '2027'; npm run build`). astro.config.mjs passes it to the pages
// and to the browser script as `globalThis.__QUANT_YEAR__`.
export const DEFAULT_YEAR = 2026;

const forced = globalThis.__QUANT_YEAR__ ?? (typeof process !== 'undefined' ? Number(process.env?.QUANT_YEAR) : 0);

export const YEAR = Number.isInteger(forced) && forced > 0 ? forced : DEFAULT_YEAR;
