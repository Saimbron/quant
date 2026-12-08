// Figures of the page "what changes in the payslip in 2027": every one comes from params.js or from
// the calculators run with the rules of each year, so the page cannot disagree with them.
import { withYear, withParams, sueldoNeto, cuotaAutonomo } from './tax.js';
import { PARAMS } from './params.js';
import { makeFormat } from './calcs.js';

export const CHANGE = { from: 2026, to: 2027 };
export const YEAR_PAGE = { es: '/nomina-2027/', ca: '/ca/nomina-2027/' };

// Gross yearly salaries compared in the table: the new minimum wage, the range where the deduction
// fades out, and a few above it
export const ROWS = [18004, 19000, 20000, 21000, 22000, 23000, 25000, 30000, 40000, 60000];

const A = PARAMS[CHANGE.from];
const B = PARAMS[CHANGE.to];
const net = (year, bruto, pagas) => withYear(year, () => sueldoNeto({ bruto, pagas }));

// The same gross salary with the rules of each year, in 12 payslips
export function yearRows() {
  return ROWS.map((bruto) => {
    const antes = net(CHANGE.from, bruto, 12);
    const despues = net(CHANGE.to, bruto, 12);
    return {
      bruto,
      antes: antes.netoMes,
      despues: despues.netoMes,
      tipoAntes: antes.tipoIRPF,
      tipoDespues: despues.tipoIRPF,
      difMes: despues.netoMes - antes.netoMes,
      difAnio: despues.netoAnual - antes.netoAnual,
      esSMI: bruto === B.smi.anual,
    };
  });
}

// The minimum wage of each year, in 14 payslips
export function smiChange() {
  const antes = net(CHANGE.from, A.smi.anual, 14);
  const despues = net(CHANGE.to, B.smi.anual, 14);
  return { antes, despues, difMes: despues.netoMes - antes.netoMes, difExtra: despues.netoExtra - antes.netoExtra };
}

// The Regulation subtracts the deduction first and applies the 43 % limit afterwards. If the tax agency's
// algorithm did it the other way round, some salaries would keep more: by how much, and where
export function otherReading() {
  const alt = { ...B, deduccion: { ...B.deduccion, limiteAntes: true } };
  let max = 0;
  let desde = null;
  let hasta = null;
  for (let bruto = B.smi.anual; bruto <= 24000; bruto += 4) {
    const dif = withParams(alt, () => sueldoNeto({ bruto, pagas: 12 }).netoMes) - net(CHANGE.to, bruto, 12).netoMes;
    max = Math.max(max, dif);
    if (dif > 1) { desde ??= bruto; hasta = bruto; }
  }
  return { max, desde, hasta };
}

export function yearPageVars(locale) {
  const f = makeFormat(locale);
  const short = (x) => `${f.num(x * 100, 1)} %`; // 0.315 → 31,5 %
  const pct = (x) => f.pct(x * 100); // 0.0015 → 0,15 %
  const smi = smiChange();
  const otra = otherReading();
  const cuotaMin = (year) => withYear(year, () => cuotaAutonomo({ ingresos: 500 }).cuota);
  return {
    from: String(CHANGE.from), to: String(CHANGE.to),
    smi26: f.eur0(A.smi.mes), smi27: f.eur0(B.smi.mes),
    smiAnual26: f.eur0(A.smi.anual), smiAnual27: f.eur0(B.smi.anual),
    smi27x12: f.eur(B.smi.anual / 12),
    smiSube: `${f.num((B.smi.mes / A.smi.mes - 1) * 100, 1)} %`,
    smiSubeEur: f.eur0(B.smi.mes - A.smi.mes),
    smiNeto26: f.eur(smi.antes.netoMes), smiNeto27: f.eur(smi.despues.netoMes),
    smiTipo26: f.pct(smi.antes.tipoIRPF),
    smiDif: f.eur(smi.difMes), smiDifExtra: f.eur(smi.difExtra), smiRet26: f.eur(smi.antes.irpfPaga),
    otraMax: f.eur0(otra.max), otraDesde: f.eur0(Math.round(otra.desde / 100) * 100), otraHasta: f.eur0(Math.round(otra.hasta / 100) * 100),
    ded: f.eur(B.deduccion.importe), ded26: f.eur(A.deduccion.importe),
    dedHasta: f.eur0(B.deduccion.hasta), dedFin: f.eur(B.deduccion.fin),
    mei26: pct(A.ss.mei), mei27: pct(B.ss.mei),
    meiE26: pct(A.empresa.mei), meiE27: pct(B.empresa.mei),
    meiEj: f.eur((30000 / 12) * (B.ss.mei - A.ss.mei)),
    sol26a: pct(A.solidaridad[0][1]), sol26b: pct(A.solidaridad.at(-1)[1]),
    sol27a: pct(B.solidaridad[0][1]), sol27b: pct(B.solidaridad.at(-1)[1]),
    iprem: f.eur0(B.iprem),
    meiA26: short(A.autonomos.mei), meiA27: short(B.autonomos.mei),
    tipoA26: short(A.autonomos.tipo), tipoA27: short(B.autonomos.tipo),
    cuotaMin26: f.eur(cuotaMin(CHANGE.from)), cuotaMin27: f.eur(cuotaMin(CHANGE.to)),
    dificil26: `${f.num(A.dificil.tipo * 100, 0)} %`, dificilTope26: f.eur0(A.dificil.tope),
    dificil27: `${f.num(B.dificil.tipo * 100, 0)} %`, dificilTope27: f.eur0(B.dificil.tope),
    baseMax26: f.eur(A.ss.baseMax), baseMaxAnual: f.eur0(A.ss.baseMax * 12),
  };
}
