// Worked examples and figures for the explanatory section of each calculator.
// Nothing here is typed by hand: every number comes from the same functions the calculators use,
// so the examples cannot disagree with them and they follow the yearly parameter update.
import { compute, makeFormat, DEFAULTS } from './calcs.js';
import { sueldoNeto, cuotaAutonomo, factura, asalariadoOAutonomo, SS, IPREM, SMI, TIPO_AUTONOMOS, TARIFA_PLANA, TRAMOS_AUTONOMOS, COTIZACION_PARO } from './tax.js';
import { YEAR } from './year.js';

// Three cases per calculator, as changes over that calculator's defaults
export const CASES = {
  sueldo: [
    { bruto: 18000 },
    { bruto: 30000, hijos: 2 },
    { bruto: 45000, pagas: 12 },
  ],
  finiquito: [
    { bruto: 24000, alta: '2023-09-01', baja: `${YEAR}-06-15`, motivo: 'voluntaria', pagas: 14, vacaciones: 10 },
    { bruto: 30000, alta: '2019-02-01', baja: `${YEAR}-03-31`, motivo: 'objetivo', pagas: 12, vacaciones: 5 },
    { bruto: 36000, alta: '2008-05-01', baja: `${YEAR}-09-30`, motivo: 'improcedente', pagas: 14, vacaciones: 20 },
  ],
  paro: [
    { bruto: 18000, meses: 12, hijos: 0 },
    { bruto: 21000, meses: 30, hijos: 1 },
    { bruto: 48000, meses: 72, hijos: 2 },
  ],
  autonomos: [
    { ingresos: 1200, gastos: 200, tarifaPlana: true },
    { ingresos: 2200, gastos: 300 },
    { ingresos: 6000, gastos: 1200 },
  ],
  factura: [
    { importe: 1000, modo: 'base', iva: 21, irpf: 15 },
    { importe: 1000, modo: 'base', iva: 21, irpf: 7 },
    { importe: 1500, modo: 'total', iva: 21, irpf: 15 },
  ],
  hora: [
    { netoMes: 1500, gastosMes: 150, horasSemana: 25, semanasLibres: 6 },
    { netoMes: 2000, gastosMes: 250, horasSemana: 30, semanasLibres: 6 },
    { netoMes: 3000, gastosMes: 400, horasSemana: 30, semanasLibres: 8 },
  ],
  comparar: [
    { bruto: 22000, gastos: 100 },
    { bruto: 35000, gastos: 200 },
    { bruto: 50000, gastos: 300 },
  ],
};

// Keeps a figure and its unit on the same line: «5,07 %», «590,89 €»
export const nb = (s) => String(s).replace(/(\d) (?=[%€])/g, (_, digit) => digit + String.fromCharCode(160));

const share = (part, whole, f, d = 1) => f.pct(whole > 0 ? (part / whole) * 100 : 0, d);

// What each case shows: the rows of its small table and the variables its sentence can use
function describe(calc, s, r, f) {
  const x = r.raw;
  const o = r.out;
  if (calc === 'sueldo') {
    const sinHijos = sueldoNeto({ bruto: s.bruto, pagas: +s.pagas, hijos: 0 });
    const en14 = sueldoNeto({ bruto: s.bruto, pagas: 14, hijos: +s.hijos });
    return {
      rows: [f.eur(x.brutoPaga), f.neg(x.ssMes), `${f.neg(x.irpfPaga)} (${f.pct(x.tipoIRPF)})`, f.eur(x.netoMes), x.netoExtra != null ? f.eur(x.netoExtra) : '—', f.eur(x.netoAnual)],
      vars: {
        bruto: f.eur0(x.bruto), brutoPaga: f.eur(x.brutoPaga), ss: f.eur(x.ssMes), tipoIRPF: f.pct(x.tipoIRPF), irpf: f.eur(x.irpfPaga),
        neto: f.eur(x.netoMes), extra: x.netoExtra != null ? f.eur(x.netoExtra) : '—', netoAnual: f.eur(x.netoAnual), pctNeto: share(x.netoAnual, x.bruto, f),
        tipoSinHijos: f.pct(sinHijos.tipoIRPF), difMes: f.eur(x.netoMes - sinHijos.netoMes), difAnual: f.eur(x.netoAnual - sinHijos.netoAnual),
        neto14: f.eur(en14.netoMes), extra14: f.eur(en14.netoExtra),
      },
    };
  }
  if (calc === 'finiquito') {
    return {
      rows: [o.antiguedad, o.salario, o.vacaciones, o.pagas, f.eur(x.indemnizacion), f.eur(x.total)],
      vars: {
        bruto: f.eur0(s.bruto), antiguedad: o.antiguedad, salario: o.salario, diasMes: String(x.diasUltimoMes), vacaciones: o.vacaciones, vacDias: o.vacDias,
        pagas: f.eur(x.pagasImporte), liquidacion: o.liquidacion, diasIndem: o.diasIndem, indemnizacion: o.indemnizacion, total: f.eur(x.total),
      },
    };
  }
  if (calc === 'paro') {
    return {
      rows: [o.base, o.duracion, f.eur(x.neto70), x.dias > 180 ? f.eur(x.neto60) : '—', o.total],
      vars: {
        bruto: f.eur0(s.bruto), base: o.base, duracion: o.duracion, setenta: f.eur(x.base * 0.7), max: f.eur(x.max), min: f.eur(x.min),
        neto70: f.eur(x.neto70), neto60: f.eur(x.neto60), cotizacion: f.eur(x.cotizacion), total: o.total,
      },
    };
  }
  if (calc === 'autonomos') {
    return {
      rows: [o.computable, o.tramo, o.base, f.eur(x.cuota), o.anual],
      vars: {
        ingresos: f.eur0(s.ingresos), gastos: f.eur0(s.gastos), rendimiento: f.eur(x.rendimiento), computable: o.computable, tramoN: String(x.tramo + 1),
        base: o.base, cuota: f.eur(x.cuota), cuotaTabla: f.eur(x.cuotaTabla), anual: o.anual, pctSobreRend: share(x.cuota, x.rendimiento, f),
        ahorro: f.eur((x.cuotaTabla - x.cuota) * 12),
      },
    };
  }
  if (calc === 'factura') {
    const con15 = factura({ importe: s.importe, modo: s.modo, iva: +s.iva / 100, irpf: 0.15 });
    return {
      rows: [o.base, `${o.iva} (${o.ivaPct})`, `${o.irpf} (${o.irpfPct})`, f.eur(x.total), o.tuyo],
      vars: { base: o.base, iva: o.iva, irpf: f.eur(x.retencion), total: f.eur(x.total), tuyo: o.tuyo, total15: f.eur(con15.total), difRetencion: f.eur(x.total - con15.total) },
    };
  }
  if (calc === 'hora') {
    return {
      rows: [o.facturacion, o.horas, o.cuota, o.irpf, f.eur(x.hora), o.dia],
      vars: {
        netoMes: f.eur0(s.netoMes), gastosMes: f.eur0(s.gastosMes), horasSemana: String(s.horasSemana), semanas: String(x.semanas), semanasLibres: String(s.semanasLibres),
        facturacion: o.facturacion, horas: o.horas, cuota: o.cuota, irpf: o.irpf, hora: f.eur(x.hora), dia: o.dia, pctNeto: share(x.neto, x.facturacion, f, 0),
      },
    };
  }
  // comparar
  return {
    rows: [o.neto, o.coste, o.cuota, o.irpf, f.eur0(x.facturacion), o.extra],
    vars: { bruto: o.bruto, neto: o.neto, coste: o.coste, cuota: o.cuota, irpf: o.irpf, gastos: o.gastos, facturacion: f.eur0(x.facturacion), mes: o.mes, extra: o.extra.replace(/^[+−]/, '') },
  };
}

export function guideCases(calc, locale) {
  const f = makeFormat(locale);
  return CASES[calc].map((over) => {
    const state = { ...DEFAULTS[calc], ...over };
    return { state, ...describe(calc, state, compute(calc, state, locale), f) };
  });
}

// Figures the explanations and the questions quote, by calculator
export function guideVars(calc, locale) {
  const f = makeFormat(locale);
  const ssTotal = SS.comunes + SS.desempleoIndefinido + SS.fp + SS.mei;
  const common = {
    baseMax: f.eur(SS.baseMax), pctComunes: f.pct(SS.comunes * 100), pctDesempleo: f.pct(SS.desempleoIndefinido * 100),
    pctDesempleoTemp: f.pct(SS.desempleoTemporal * 100), pctFp: f.pct(SS.fp * 100), pctMei: f.pct(SS.mei * 100), pctSS: f.pct(ssTotal * 100),
    iprem: f.eur0(IPREM), sub95: f.eur0(IPREM * 0.95), sub90: f.eur0(IPREM * 0.9), sub80: f.eur0(IPREM * 0.8), pctParo: f.pct(COTIZACION_PARO * 100),
    tipoAutonomos: f.pct(TIPO_AUTONOMOS * 100, 1), tarifaPlana: f.eur(TARIFA_PLANA),
    cuotaMin: f.eur(TRAMOS_AUTONOMOS[0].base * TIPO_AUTONOMOS), cuotaMax: f.eur(TRAMOS_AUTONOMOS.at(-1).base * TIPO_AUTONOMOS),
  };
  if (calc === 'sueldo') {
    const a = sueldoNeto({ bruto: 30000 });
    const b = sueldoNeto({ bruto: 31000 });
    const smi = sueldoNeto({ bruto: SMI.anual });
    return {
      ...common,
      sube1000: f.eur(b.netoAnual - a.netoAnual), sube1000Mes: f.eur0(b.netoMes - a.netoMes),
      smiMes: f.eur0(SMI.mes), smiAnual: f.eur0(SMI.anual), smiNeto: f.eur(smi.netoMes), smiExtra: f.eur(smi.netoExtra), smiTipo: f.pct(smi.tipoIRPF), smiNetoAnual: f.eur(smi.netoAnual),
    };
  }
  if (calc === 'autonomos') {
    const plana = cuotaAutonomo({ ingresos: 2500, gastos: 400 });
    return { ...common, ahorroPlana: f.eur0((plana.cuotaTabla - TARIFA_PLANA) * 12), cuotaEjemplo: f.eur(plana.cuotaTabla) };
  }
  if (calc === 'comparar') {
    const normal = asalariadoOAutonomo({ bruto: 30000, gastos: DEFAULTS.comparar.gastos });
    const plana = asalariadoOAutonomo({ bruto: 30000, gastos: DEFAULTS.comparar.gastos, tarifaPlana: true });
    return { ...common, factNormal: f.eur0(normal.facturacion), factPlana: f.eur0(plana.facturacion), difPlana: f.eur0(normal.facturacion - plana.facturacion) };
  }
  return common;
}
