// One page per gross salary ("30.000 € brutos en neto"). Every figure on those pages is worked out here
// with the same functions the calculators use; nothing is typed by hand.
import { sueldoNeto, prestacionParo, asalariadoOAutonomo, SMI, SS } from './tax.js';
import { PARAMS } from './params.js';
import { YEAR } from './year.js';
import { DEFAULTS, makeFormat } from './calcs.js';

const range = (from, to, step) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

// Gross yearly salaries that get a page: every 1.000 € where most salaries are, wider steps above,
// and the minimum wage of the year (the ones of earlier years keep their page, so no address is lost)
export const SALARIES = [...new Set([
  ...range(15000, 40000, 1000),
  ...range(42000, 60000, 2000),
  ...range(65000, 100000, 5000),
  ...range(15000, 100000, 5000), // every round 5.000 €, whatever the step around it
  ...Object.values(PARAMS).filter((p) => p.year <= YEAR).map((p) => p.smi.anual),
])].sort((a, b) => a - b);

export const SALARY_HUB = { es: '/sueldo-neto/', ca: '/ca/sou-net/' };
const SUFFIX = { es: 'euros-brutos', ca: 'euros-bruts' };
export const salarySlug = (lang, bruto) => `${bruto}-${SUFFIX[lang]}`;
export const salaryPath = (lang, bruto) => `${SALARY_HUB[lang]}${salarySlug(lang, bruto)}/`;
// Opens a calculator with these figures: they travel after "#", as in the shared links
export const calcLink = (path, state) => `${path}#${new URLSearchParams(Object.entries(state).map(([k, v]) => [k, String(v)])).toString()}`;

// What each link from a salary page loads into its calculator. The net-salary links say every field,
// so the calculator shows the same figure as the page whatever the visitor had saved.
export const salaryLinks = (bruto) => ({
  sueldo: (pagas) => ({ entrada: 'anual', bruto, pagas, contrato: 'indefinido', hijos: 0, menores3: 0, situacion: 3, compartidos: true }),
  paro: { bruto, meses: 36, hijos: 0 },
  finiquito: { bruto },
  comparar: { bruto, gastos: DEFAULTS.comparar.gastos, tarifaPlana: false },
});

// Family and contract situations compared on each page: [key, options for sueldoNeto]
export const SITUATIONS = [
  ['base', {}],
  ['hijo1', { hijos: 1 }],
  ['hijos2', { hijos: 2 }],
  ['menor3', { hijos: 2, menores3: 1 }],
  ['monoparental', { hijos: 1, situacion: 1, compartidos: false }],
  ['temporal', { temporal: true }],
];

export function salaryData(bruto) {
  const p14 = sueldoNeto({ bruto, pagas: 14 });
  const p12 = sueldoNeto({ bruto, pagas: 12 });
  const i = SALARIES.indexOf(bruto);
  const neighbours = SALARIES.slice(Math.max(0, i - 2), i + 3).map((b) => {
    const r = sueldoNeto({ bruto: b, pagas: 14 });
    return { bruto: b, netoMes: r.netoMes, netoAnual: r.netoAnual, tipoIRPF: r.tipoIRPF, dif: r.netoAnual - p14.netoAnual, current: b === bruto };
  });
  const situations = SITUATIONS.map(([key, opts]) => {
    const r = sueldoNeto({ bruto, pagas: 14, ...opts });
    return { key, tipoIRPF: r.tipoIRPF, netoMes: r.netoMes, netoAnual: r.netoAnual, dif: r.netoAnual - p14.netoAnual };
  });
  const paro = prestacionParo({ bruto, meses: 36, hijos: 0 });
  const auto = asalariadoOAutonomo({ bruto, gastos: DEFAULTS.comparar.gastos });
  return {
    bruto, p14, p12, neighbours, situations, paro, auto,
    esSMI: bruto === SMI.anual,
    bajoSMI: bruto < SMI.anual,
    ssAnual: p14.ssAnual, irpfAnual: p14.irpfAnual, netoAnual: p14.netoAnual,
    pctNeto: (p14.netoAnual / bruto) * 100, pctIRPF: (p14.irpfAnual / bruto) * 100, pctSS: (p14.ssAnual / bruto) * 100,
    // Of the next 1.000 € gross a year, what would reach the worker
    sube1000: sueldoNeto({ bruto: bruto + 1000, pagas: 14 }).netoAnual - p14.netoAnual,
    solidaridad: p14.lineas.solidaridad > 0,
    // With a high salary the 70 % and the 60 % both hit the legal maximum and pay the same
    paroTope: paro.neto70 === paro.neto60,
    indemAnio: (33 * bruto) / 365,
  };
}

// Every placeholder the salary pages can use, as text ready to show
export function salaryVars(bruto, locale, year) {
  const f = makeFormat(locale);
  const d = salaryData(bruto);
  return {
    bruto: f.eur0(bruto), year: String(year),
    neto14: f.eur(d.p14.netoMes), extra: f.eur(d.p14.netoExtra), neto12: f.eur(d.p12.netoMes), netoAnual: f.eur(d.netoAnual),
    pctNeto: f.pct(d.pctNeto, 1), irpfAnual: f.eur(d.irpfAnual), ssAnual: f.eur(d.ssAnual), sube1000: f.eur(d.sube1000),
    coste: f.eur0(d.auto.coste), dias: String(d.p14.diasHacienda),
    paro70: f.eur(d.paro.neto70), paro60: f.eur(d.paro.neto60), paroMeses: String(d.paro.mesesPrestacion),
    indemAnio: f.eur(d.indemAnio),
    facturacion: f.eur0(d.auto.facturacion), extraAuto: f.pct(d.auto.extra * 100, 1), gastosAuto: f.eur0(DEFAULTS.comparar.gastos),
    smiAnual: f.eur0(SMI.anual), baseMax: f.eur(SS.baseMax), solidaridadMes: f.eur(d.p14.lineas.solidaridad),
  };
}

export function hubVars(locale, year) {
  const f = makeFormat(locale);
  return { year: String(year), n: String(SALARIES.length), min: f.eur0(SALARIES[0]), max: f.eur0(SALARIES.at(-1)) };
}

// The rows of the hub page
export const salaryIndex = () => SALARIES.map((bruto) => {
  const p14 = sueldoNeto({ bruto, pagas: 14 });
  const p12 = sueldoNeto({ bruto, pagas: 12 });
  return { bruto, neto14: p14.netoMes, extra: p14.netoExtra, neto12: p12.netoMes, tipoIRPF: p14.tipoIRPF, netoAnual: p14.netoAnual, esSMI: bruto === SMI.anual };
});
