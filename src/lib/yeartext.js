// What the texts say about the year: the year itself and the figures that change with it, taken from
// params.js so that no sentence has to be edited by hand when the site moves to a new year.
//
// In the text files (i18n.js, i18n-guide.js, i18n-salary.js):
//   - `{year}`, `{ssTotal}`, `{baseMaxima}`… are filled here, once, when the file loads;
//   - a sentence that says something different each year is written as Y({ 2026: '…', 2027: '…' }).
// Placeholders that are not in this list (`{neto}`, `{bruto}`…) are left for the page to fill.
import { YEAR } from './year.js';
import { PARAMS } from './params.js';

const P = PARAMS[YEAR];
const NBSP = String.fromCharCode(160);

const num = (n, decimals) => {
  const [int, frac] = n.toFixed(decimals).split('.');
  return int.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (frac ? `,${frac}` : '');
};
const pct = (x) => `${num(x * 100, 2)}${NBSP}%`; // 0.065 → 6,50 %
const pctShort = (x) => `${String(Math.round(x * 1000) / 10).replace('.', ',')}${NBSP}%`; // 0.315 → 31,5 %
const eur = (n) => `${num(n, 2)}${NBSP}€`;
const eur0 = (n) => `${num(n, 0)}${NBSP}€`;
const cents = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

// The text for the site's year. A year without its own text uses the one of the latest earlier year.
export function Y(variants) {
  const years = Object.keys(variants).map(Number).sort((a, b) => a - b);
  const earlier = years.filter((y) => y <= YEAR);
  return variants[earlier.length ? earlier.at(-1) : years[0]];
}

const { ss, empresa: e, autonomos: a, solidaridad, deduccion: d } = P;
const ipremParo = (P.iprem * 7) / 6;
const pending = (key) => P.pendiente.includes(key);

export const YEAR_VARS = {
  year: String(YEAR),
  // Worker's Social Security
  ssTotal: pct(ss.comunes + ss.desempleoIndefinido + ss.fp + ss.mei),
  ssComunes: pct(ss.comunes),
  ssDesempleo: pct(ss.desempleoIndefinido),
  ssTemporal: pct(ss.desempleoTemporal),
  ssFp: pct(ss.fp),
  ssMei: pct(ss.mei),
  ssParo: pct(ss.comunes + ss.mei),
  baseMaxima: eur(ss.baseMax),
  solMin: pct(solidaridad[0][1] / 6),
  solMax: pct(solidaridad.at(-1)[1] / 6),
  // Employer
  ssEmpresa: pct(e.comunes + e.desempleo + e.fogasa + e.fp + e.mei),
  meiEmpresa: pct(e.mei),
  // Self-employed
  meiAutonomo: pct(a.mei),
  meiAutonomoCorto: pctShort(a.mei),
  tipoAutonomo: pctShort(a.tipo),
  cuotaMin: eur(cents(a.tramos[0].base * a.tipo)),
  cuotaMax: eur(cents(a.tramos.at(-1).base * a.tipo)),
  tarifaPlana: eur(a.tarifaPlana),
  // Unemployment benefit: limits by number of children
  paroMax0: eur0(ipremParo * 1.75),
  paroMax1: eur0(ipremParo * 2),
  paroMax2: eur0(ipremParo * 2.25),
  paroMin0: eur0(ipremParo * 0.8),
  paroMin1: eur0(ipremParo * 1.07),
  // Minimum wage and the deduction for low salaries
  smiAnualY: eur0(P.smi.anual),
  dedImporte: eur(d.importe),
  dedFin: d.fin ? eur(d.fin) : '',
};

// Wording that depends on the language, and on whether everything for the year has been published
const figure = eur(a.pluriactividad);
const allOfficial = P.pendiente.length === 0;
// Catalan elides the article before a figure that starts with "u": «a l’1,00 %», «de l’1,00 %»
const elide = YEAR_VARS.meiAutonomo.startsWith('1');
const LOCAL = {
  es: {
    pluriLimite: pending('pluriactividad') ? `${figure} (la cifra de ${YEAR - 1}; la de ${YEAR} aún no se ha publicado)` : `${figure} en ${YEAR}`,
    oficiales: allOfficial ? `los parámetros oficiales de ${YEAR}` : `lo publicado para ${YEAR} y, en lo que falta por publicar, las cifras de ${YEAR - 1}`,
    tablaProrrogada: pending('tablaAutonomos') ? `Tabla de 2025, que sigue en vigor mientras no se publique la de ${YEAR},` : `Tabla de 2025 prorrogada para ${YEAR}`,
    alMeiAutonomo: `al ${YEAR_VARS.meiAutonomo}`,
    delMeiAutonomo: `del ${YEAR_VARS.meiAutonomo}`,
  },
  ca: {
    pluriLimite: pending('pluriactividad') ? `${figure} (la xifra del ${YEAR - 1}; la del ${YEAR} encara no s’ha publicat)` : `${figure} el ${YEAR}`,
    oficiales: allOfficial ? `els paràmetres oficials del ${YEAR}` : `el que s’ha publicat per al ${YEAR} i, en el que falta per publicar, les xifres del ${YEAR - 1}`,
    tablaProrrogada: pending('tablaAutonomos') ? `Taula del 2025, que continua en vigor mentre no es publiqui la del ${YEAR},` : `Taula del 2025 prorrogada per al ${YEAR}`,
    alMeiAutonomo: `${elide ? 'a l’' : 'al '}${YEAR_VARS.meiAutonomo}`,
    delMeiAutonomo: `${elide ? 'de l’' : 'del '}${YEAR_VARS.meiAutonomo}`,
  },
};

// The same wording for the pages written as components
export const yearWords = (lang) => LOCAL[lang];

// Fills the year placeholders in every string of a tree of texts, leaving the other placeholders alone
export function withYearText(tree, locale) {
  const vars = { ...YEAR_VARS, ...LOCAL[locale] };
  const walk = (node) => {
    if (typeof node === 'string') return node.replace(/\{(\w+)\}/g, (all, key) => (key in vars ? vars[key] : all));
    if (Array.isArray(node)) return node.map(walk);
    if (node && typeof node === 'object') return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, walk(v)]));
    return node;
  };
  return walk(tree);
}

// What has not been published yet for the site's year (empty when everything is official)
export const PENDING = P.pendiente;
