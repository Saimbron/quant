// Motor de cálculo (España, territorio común). Las cifras de cada año están en params.js; aquí están las
// reglas: algoritmo de retenciones de la AEAT, RD 142/2024 (límites excluyentes), arts. 81 a 86 del
// Reglamento del IRPF, Ley General de la Seguridad Social y Estatuto de los Trabajadores.
import { PARAMS } from './params.js';
import { YEAR } from './year.js';

export { YEAR };

if (!PARAMS[YEAR]) throw new Error(`No hay parámetros para ${YEAR}: añádelos en src/lib/params.js`);

// Parámetros en uso: los del año de la web, salvo dentro de withYear()
const ACTIVE = PARAMS[YEAR];
let P = ACTIVE;

// Ejecuta `fn` con otros parámetros: los de otro año (withYear) o una variante de ellos
export function withParams(params, fn) {
  const prev = P;
  P = params;
  try {
    return fn();
  } finally {
    P = prev;
  }
}

// Ejecuta `fn` con las reglas de otro año, para comparar dos años en una misma página
export function withYear(year, fn) {
  if (!PARAMS[year]) throw new Error(`No hay parámetros para ${year}`);
  return withParams(PARAMS[year], fn);
}

export const SS = ACTIVE.ss;
export const SMI = ACTIVE.smi;

// Límites de entrada: evitan cuelgues y desbordamientos con valores absurdos
export const LIMITS = {
  money: 100_000_000,
  hijos: 6,
};

// Escala de retenciones (estatal + autonómica general)
const ESCALA = [
  [12450, 0.19],
  [20200, 0.24],
  [35200, 0.3],
  [60000, 0.37],
  [300000, 0.45],
  [Infinity, 0.47],
];

export const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const trunc2 = (n) => Math.floor(n * 100 + 1e-9) / 100;
const money = (v) => Math.min(LIMITS.money, Math.max(0, Number.isFinite(+v) ? +v : 0));
const int = (v, min, max) => Math.min(max, Math.max(min, Math.trunc(Number.isFinite(+v) ? +v : 0)));

export function escala(base) {
  let cuota = 0;
  let desde = 0;
  for (const [hasta, tipo] of ESCALA) {
    if (base <= desde) break;
    cuota += (Math.min(base, hasta) - desde) * tipo;
    desde = hasta;
  }
  return cuota;
}

// Límites excluyentes de retención (RD 142/2024): [0 hijos, 1 hijo, 2 o más]
const LIMITES = {
  1: [null, 17644, 18694], // monoparental (sin hijos no aplica: se trata como situación 3)
  2: [17197, 18130, 19262], // cónyuge con rentas anuales de hasta 1.500 €
  3: [15876, 16342, 16867], // resto de casos
};

const MIN_DESCENDIENTES = [2400, 2700, 4000, 4500];

export function reduccionTrabajo(rnt) {
  if (rnt <= 14852) return 7302;
  if (rnt <= 17673.52) return round2(7302 - 1.75 * (rnt - 14852));
  if (rnt < 19747.5) return round2(2364.34 - 1.14 * (rnt - 17673.52));
  return 0;
}

// Tipo de retención según el algoritmo de la AEAT (sin regularización)
export function retencionIRPF({ bruto, cotizaciones, hijos = 0, menores3 = 0, compartidos = true, situacion = 3, temporal = false }) {
  bruto = money(bruto);
  hijos = int(hijos, 0, LIMITS.hijos);
  menores3 = int(menores3, 0, hijos);
  situacion = [1, 2, 3].includes(+situacion) ? +situacion : 3;
  if (bruto <= 0) return { tipo: 0, cuota: 0 };

  const sit = situacion === 1 && hijos === 0 ? 3 : situacion;
  const limite = LIMITES[sit][Math.min(hijos, 2)];
  if (bruto <= limite) return { tipo: 0, cuota: 0, limite };

  const rnt = Math.max(0, bruto - cotizaciones);
  const otrosGastos = Math.min(2000, rnt);
  const rntReducido = Math.max(0, rnt - otrosGastos - reduccionTrabajo(rnt));
  const reducciones = hijos > 2 ? 600 : 0;
  const base = Math.max(0, rntReducido - reducciones);

  const entero = compartidos ? 0.5 : 1;
  let minDesc = 0;
  for (let i = 0; i < hijos; i++) minDesc += MIN_DESCENDIENTES[Math.min(i, 3)] * entero;
  minDesc += menores3 * 2800 * entero;
  const minimo = 5550 + round2(minDesc);

  const cuota1 = escala(base);
  const cuota2 = escala(minimo);
  let cuota = cuota1 > cuota2 ? cuota1 - cuota2 : 0;
  // Desde 2027 la deducción de los salarios bajos se resta ya en la nómina (art. 85.3 del Reglamento del
  // IRPF) y después se aplica el límite del 43 % (art. 85.4), que es el orden en que está escrito.
  // `limiteAntes` calcula la otra lectura posible, para decir cuánto cambiaría (yearpage.js).
  const d = P.deduccion;
  const rebaja = d.enNomina && bruto < d.fin ? (bruto <= d.hasta ? d.importe : d.importe - d.pendiente * (bruto - d.hasta)) : 0;
  const tope = bruto <= 35200 ? (bruto - limite) * 0.43 : Infinity;
  cuota = d.limiteAntes ? Math.max(0, Math.min(cuota, tope) - rebaja) : Math.min(Math.max(0, cuota - rebaja), tope);

  let tipo = trunc2((cuota / bruto) * 100);
  if (temporal && tipo < 2) tipo = 2;
  return { tipo, cuota: round2((bruto * tipo) / 100), limite };
}

function solidaridadMes(salarioMes) {
  const exceso = salarioMes - P.ss.baseMax;
  if (exceso <= 0) return 0;
  let total = 0;
  let desde = 0;
  for (const [hasta, tipoTotal] of P.solidaridad) {
    const tipo = tipoTotal / 6; // la parte del trabajador
    const tope = hasta * P.ss.baseMax;
    const tramo = Math.min(exceso, tope) - desde;
    if (tramo <= 0) break;
    total += tramo * tipo;
    desde = tope;
    if (exceso <= tope) break;
  }
  return total;
}

export function sueldoNeto({ bruto, pagas = 14, hijos = 0, menores3 = 0, compartidos = true, situacion = 3, temporal = false }) {
  bruto = money(bruto);
  pagas = +pagas === 12 ? 12 : 14;
  const salarioMes = bruto / 12; // prorrateado, incluye pagas extra
  const ss = P.ss;
  const baseMes = Math.min(salarioMes, ss.baseMax);
  const desempleo = temporal ? ss.desempleoTemporal : ss.desempleoIndefinido;
  const lineas = {
    comunes: round2(baseMes * ss.comunes),
    desempleo: round2(baseMes * desempleo),
    fp: round2(baseMes * ss.fp),
    mei: round2(baseMes * ss.mei),
    solidaridad: round2(solidaridadMes(salarioMes)),
  };
  const ssMes = lineas.comunes + lineas.desempleo + lineas.fp + lineas.mei + lineas.solidaridad;
  const ssAnual = ssMes * 12;
  const irpf = retencionIRPF({ bruto, cotizaciones: ssAnual, hijos, menores3, compartidos, situacion, temporal });
  const brutoPaga = round2(bruto / pagas);
  const irpfPaga = round2((brutoPaga * irpf.tipo) / 100);
  const netoMes = brutoPaga - ssMes - irpfPaga;
  const netoExtra = pagas === 14 ? brutoPaga - irpfPaga : null;
  const irpfAnual = irpf.cuota;
  const netoAnual = bruto - ssAnual - irpfAnual;
  return {
    bruto, pagas, brutoPaga, baseMes, lineas, ssMes, ssAnual,
    tipoSS: ss.comunes + desempleo + ss.fp + ss.mei,
    tipoIRPF: irpf.tipo, irpfPaga, irpfAnual,
    netoMes, netoExtra, netoAnual,
    diasHacienda: bruto > 0 ? Math.round(((ssAnual + irpfAnual) / bruto) * 365) : 0,
  };
}

// Bruto anual que deja un neto dado en un mes normal (lo inverso de sueldoNeto), para quien solo sabe
// lo que le llega al banco. El neto crece con el bruto, así que basta una búsqueda binaria.
export function brutoDesdeNeto(netoMes, opts = {}) {
  const objetivo = money(netoMes);
  if (objetivo <= 0) return 0;
  const neto = (bruto) => sueldoNeto({ ...opts, bruto }).netoMes;
  let lo = 0;
  let hi = Math.max(1000, objetivo * 30);
  while (neto(hi) < objetivo && hi < LIMITS.money) hi *= 2;
  for (let i = 0; i < 60 && hi - lo > 0.005; i++) {
    const mid = (lo + hi) / 2;
    if (neto(mid) < objetivo) lo = mid;
    else hi = mid;
  }
  // Rounding in the payslip makes several almost equal salaries leave the same net: prefer the round one,
  // which is the figure a contract would carry
  const cents = Math.round(objetivo * 100);
  for (const step of [1000, 500, 100, 50, 10, 5, 1]) {
    const c = Math.round(hi / step) * step;
    if (Math.abs(c - hi) <= hi * 0.002 && Math.round(neto(c) * 100) === cents) return c;
  }
  return round2(hi);
}

// Autónomos: tabla de tramos, tipo y tarifa plana del año (params.js)
export const TRAMOS_AUTONOMOS = ACTIVE.autonomos.tramos;
export const TIPO_AUTONOMOS = ACTIVE.autonomos.tipo;
export const TARIFA_PLANA = ACTIVE.autonomos.tarifaPlana;
export const BASE_MIN_SOCIETARIO = ACTIVE.autonomos.baseMinSocietario;

export function tramoAutonomo(computable) {
  const tramos = P.autonomos.tramos;
  // Tabla reducida (los tres primeros tramos): va «hasta» cada tope, salvo el tercero, que termina antes
  // del suyo (1.166,70 € ya es tabla general)
  if (computable < tramos[2].hasta) return computable <= tramos[0].hasta ? 0 : computable <= tramos[1].hasta ? 1 : 2;
  return tramos.findIndex((t, i) => i >= 3 && computable <= t.hasta);
}

export function cuotaAutonomo({ ingresos, gastos = 0, tarifaPlana = false, societario = false }) {
  ingresos = money(ingresos);
  gastos = money(gastos);
  const rendimiento = ingresos - gastos;
  const deduccion = round2(Math.max(0, rendimiento) * (societario ? 0.03 : 0.07));
  const computable = rendimiento - deduccion;
  const idx = tramoAutonomo(computable);
  const a = P.autonomos;
  const baseTabla = a.tramos[idx].base;
  const base = societario ? Math.max(baseTabla, a.baseMinSocietario) : baseTabla;
  const cuotaTabla = round2(base * a.tipo);
  const cuota = tarifaPlana ? a.tarifaPlana : cuotaTabla;
  return { rendimiento, deduccion, computable, tramo: idx, base, cuota, cuotaTabla, anual: round2(cuota * 12) };
}

// Gastos de difícil justificación en estimación directa simplificada (porcentaje y tope del año)
export const DIFICIL = ACTIVE.dificil;

export function factura({ importe, modo = 'base', iva = 0.21, irpf = 0.15 }) {
  importe = money(importe);
  const base = round2(modo === 'total' ? importe / (1 + iva - irpf) : importe);
  const cuotaIVA = round2(base * iva);
  const retencion = round2(base * irpf);
  // El total se suma con las cifras ya redondeadas para que la factura cuadre
  const total = round2(base + cuotaIVA - retencion);
  return { base, iva, irpf, cuotaIVA, retencion, total, tuyo: round2(base - retencion) };
}

// Neto anual de un autónomo en estimación directa simplificada a partir de su facturación anual (sin IVA)
export function netoAutonomo(facturacion, gastosMes, tarifaPlana = false) {
  const cuota = cuotaAutonomo({ ingresos: facturacion / 12, gastos: gastosMes, tarifaPlana });
  const rn = facturacion - gastosMes * 12 - cuota.anual;
  const dificil = Math.min(Math.max(0, rn) * P.dificil.tipo, P.dificil.tope);
  const base = Math.max(0, rn - dificil);
  const irpf = Math.max(0, escala(base) - escala(5550));
  return { neto: rn - irpf, irpf, cuotaAnual: cuota.anual, tramo: cuota.tramo };
}

// Menor facturación anual que deja al menos `objetivo` neto. La cuota sube a saltos por tramos,
// así que el neto no crece de forma continua: se busca dentro de cada tramo y se toma el mínimo.
export function facturacionNecesaria(objetivo, gastosMes, tarifaPlana = false) {
  const net = (f) => netoAutonomo(f, gastosMes, tarifaPlana).neto;
  const toF = (computable) => 12 * (gastosMes + computable / 0.93);
  const ranges = [];
  if (tarifaPlana) ranges.push([0, Infinity]);
  else {
    let desde = 0;
    P.autonomos.tramos.forEach((t, i) => {
      const lo = i === 0 ? 0 : desde;
      const hi = t.hasta === Infinity ? Infinity : toF(t.hasta);
      ranges.push([lo, hi]);
      desde = hi;
    });
  }
  let best = null;
  for (let [lo, hi] of ranges) {
    if (best !== null && lo >= best) break;
    if (hi === Infinity) {
      hi = Math.max(lo * 2, 1000);
      while (net(hi) < objetivo && hi < LIMITS.money) hi *= 2;
      if (net(hi) < objetivo) continue;
    } else {
      hi -= 0.25; // margen para quedar dentro del tramo pese al redondeo de céntimos
      if (hi < lo || net(hi) < objetivo) continue;
    }
    if (net(lo) >= objetivo) { best = best === null ? lo : Math.min(best, lo); continue; }
    let a = lo;
    let b = hi;
    for (let k = 0; k < 60 && b - a > 0.005; k++) {
      const m = (a + b) / 2;
      if (net(m) >= objetivo) b = m;
      else a = m;
    }
    best = best === null ? b : Math.min(best, b);
  }
  return best;
}

// ---------- Finiquito e indemnización ----------
// Estatuto de los Trabajadores: art. 49.1.c (fin de contrato temporal, 12 días por año), art. 53.1.b
// (despido objetivo, 20 días, tope de 12 mensualidades), art. 56.1 y DT 11.ª (improcedente: 33 días,
// 45 por la antigüedad anterior al 12-2-2012, topes de 24 y 42 mensualidades de 30 días).
export const MOTIVOS = {
  improcedente: { dias: 33, tope: 720 },
  objetivo: { dias: 20, tope: 360 },
  temporal: { dias: 12, tope: Infinity },
  voluntaria: { dias: 0, tope: 0 },
  disciplinario: { dias: 0, tope: 0 },
};
export const EXENCION_INDEMNIZACION = 180000;
const DAY = 86400000;
const REFORMA_2012 = Date.UTC(2012, 1, 12);

// "AAAA-MM-DD" a milisegundos UTC, o null si la fecha no existe
export function parseDate(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s ?? ''));
  if (!m) return null;
  const [y, mo, d] = [+m[1], +m[2], +m[3]];
  if (y < 1950 || y > 2100) return null;
  const t = Date.UTC(y, mo - 1, d);
  const back = new Date(t);
  return back.getUTCMonth() === mo - 1 && back.getUTCDate() === d ? t : null;
}

// Meses de servicio entre `from` (incluido) y `to` (excluido). El mes empezado cuenta entero,
// como prorratea el Tribunal Supremo la antigüedad para la indemnización.
export function mesesServicio(from, to) {
  if (to <= from) return 0;
  const a = new Date(from);
  const b = new Date(to);
  const at = (n) => Date.UTC(a.getUTCFullYear(), a.getUTCMonth() + n, a.getUTCDate());
  let meses = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth());
  if (at(meses) > to) meses -= 1;
  return at(meses) < to ? meses + 1 : meses;
}

const dias = (from, to) => Math.max(0, Math.round((to - from) / DAY));

export function finiquito({ bruto, alta, baja, motivo = 'improcedente', pagas = 14, vacaciones = 0 }) {
  bruto = money(bruto);
  pagas = +pagas === 12 ? 12 : 14;
  const regla = MOTIVOS[motivo] ?? MOTIVOS.improcedente;
  const fin = parseDate(baja) ?? Date.UTC(P.year, 9, 31);
  const ini = Math.min(parseDate(alta) ?? fin, fin);
  const finEx = fin + DAY; // el último día también se trabaja
  const f = new Date(fin);
  const y = f.getUTCFullYear();
  const mo = f.getUTCMonth();
  const mensual = bruto / pagas;

  // Salario del último mes, en mes comercial de 30 días: el mes entero vale una mensualidad
  const inicioMes = Math.max(ini, Date.UTC(y, mo, 1));
  const mesEntero = inicioMes === Date.UTC(y, mo, 1) && f.getUTCDate() === new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
  const diasUltimoMes = mesEntero ? 30 : Math.min(30, dias(inicioMes, finEx));
  const salario = round2((mensual * diasUltimoMes) / 30);

  // Vacaciones: 30 días naturales al año, generados en proporción a lo trabajado este año
  const inicioAnio = Math.max(ini, Date.UTC(y, 0, 1));
  const generadas = Math.min(30, (30 * dias(inicioAnio, finEx)) / 365);
  const vacDias = round2(Math.max(0, generadas - int(vacaciones, 0, 30)));
  const vacImporte = round2((vacDias * mensual) / 30);

  // Pagas extra sin prorratear: la de Navidad se genera de enero a diciembre y la de verano de julio a junio
  let pagasPend = 0;
  if (pagas === 14) {
    const julio = Date.UTC(mo >= 6 ? y : y - 1, 6, 1);
    pagasPend = Math.min(1, dias(inicioAnio, finEx) / 365) + Math.min(1, dias(Math.max(ini, julio), finEx) / 365);
  }
  pagasPend = round2(pagasPend);
  const pagasImporte = round2(pagasPend * mensual);

  // Indemnización: días de salario por año trabajado, con el salario diario sobre 365 días
  const meses = mesesServicio(ini, finEx);
  let diasIndem = 0;
  let mixta = false;
  if (motivo === 'improcedente' && ini < REFORMA_2012) {
    const d45 = (45 * mesesServicio(ini, Math.min(finEx, REFORMA_2012))) / 12;
    const d33 = (33 * mesesServicio(Math.max(ini, REFORMA_2012), finEx)) / 12;
    diasIndem = d45 > 720 ? Math.min(d45, 1260) : Math.min(d45 + d33, 720);
    mixta = d33 > 0 && d45 <= 720;
  } else {
    diasIndem = Math.min((regla.dias * meses) / 12, regla.tope);
  }
  diasIndem = round2(diasIndem);
  const sinTope = motivo === 'improcedente' && ini < REFORMA_2012 ? diasIndem : (regla.dias * meses) / 12;
  const indemnizacion = round2((diasIndem * bruto) / 365);
  const liquidacion = round2(salario + vacImporte + pagasImporte);
  return {
    meses, diasUltimoMes, salario, vacDias, vacImporte, pagasPend, pagasImporte, liquidacion,
    diasPorAnio: motivo === 'improcedente' && ini < REFORMA_2012 ? 45 : regla.dias, mixta,
    diasIndem, indemnizacion, topeAplicado: sinTope > diasIndem + 0.005,
    // La exención del art. 7.e de la Ley del IRPF cubre el despido, no la indemnización por fin de contrato temporal
    exenta: motivo === 'temporal' ? 0 : Math.min(indemnizacion, EXENCION_INDEMNIZACION),
    total: round2(liquidacion + indemnizacion),
  };
}

// ---------- Prestación por desempleo (LGSS, arts. 269, 270 y 273) ----------
// Los topes se calculan sobre el IPREM mensual más una sexta parte.
export const IPREM = ACTIVE.iprem;
const PARO_MAX = [1.75, 2, 2.25]; // sin hijos, un hijo, dos o más
const PARO_MIN = [0.8, 1.07, 1.07];
export const COTIZACION_PARO = ACTIVE.ss.comunes + ACTIVE.ss.mei; // lo que el SEPE descuenta al beneficiario
// [días cotizados en los últimos 6 años, días de prestación]
export const DURACION_PARO = [
  [360, 120], [540, 180], [720, 240], [900, 300], [1080, 360], [1260, 420],
  [1440, 480], [1620, 540], [1800, 600], [1980, 660], [2160, 720],
];

export function duracionParo(diasCotizados) {
  let d = 0;
  for (const [desde, prest] of DURACION_PARO) if (diasCotizados >= desde) d = prest;
  return d;
}

export function prestacionParo({ bruto, meses = 36, hijos = 0 }) {
  bruto = money(bruto);
  const h = int(hijos, 0, 2);
  // Base reguladora: media de las bases de desempleo de los últimos 180 días, con el tope de la base máxima
  const base = round2(Math.min(bruto / 12, P.ss.baseMax));
  const ipremParo = (P.iprem * 7) / 6;
  const max = round2(ipremParo * PARO_MAX[h]);
  const min = round2(ipremParo * PARO_MIN[h]);
  const d = duracionParo(int(meses, 0, 72) * 30);
  const clamp = (v) => Math.min(max, Math.max(min, v));
  const bruto70 = d ? round2(clamp(base * 0.7)) : 0;
  const bruto60 = d > 180 ? round2(clamp(base * 0.6)) : 0;
  const cotizacion = d ? round2(base * (P.ss.comunes + P.ss.mei)) : 0;
  const neto70 = round2(Math.max(0, bruto70 - cotizacion));
  const neto60 = d > 180 ? round2(Math.max(0, bruto60 - cotizacion)) : 0;
  const meses70 = Math.min(d, 180) / 30;
  const meses60 = Math.max(0, d - 180) / 30;
  return {
    base, dias: d, mesesPrestacion: d / 30, max, min,
    bruto70, bruto60, cotizacion, neto70, neto60, meses70, meses60,
    tope: !d ? null : base * 0.7 > max ? 'max' : base * 0.7 < min ? 'min' : null,
    total70: round2(neto70 * meses70),
    total60: round2(neto60 * meses60),
    cotizacionTotal: round2(cotizacion * (d / 30)),
    total: round2(neto70 * meses70 + neto60 * meses60),
  };
}

// ---------- Asalariado o autónomo ----------
// Cotización de la empresa (params.js), más 5/6 de la cotización de solidaridad
export const tipoEmpresa = (e = P.empresa) => e.comunes + e.desempleo + e.fogasa + e.fp + e.mei;

export function asalariadoOAutonomo({ bruto, gastos = 0, tarifaPlana = false }) {
  const s = sueldoNeto({ bruto, pagas: 14 });
  gastos = money(gastos);
  const salarioMes = s.bruto / 12;
  const coste = round2(s.bruto + 12 * (Math.min(salarioMes, P.ss.baseMax) * tipoEmpresa() + solidaridadMes(salarioMes) * 5));
  const found = facturacionNecesaria(s.netoAnual, gastos, tarifaPlana);
  const facturacion = found ?? 0;
  const a = netoAutonomo(facturacion, gastos, tarifaPlana);
  return {
    ok: found !== null,
    bruto: s.bruto, netoAsalariado: s.netoAnual, coste,
    facturacion, facturacionMes: facturacion / 12,
    cuota: a.cuotaAnual, irpf: a.irpf, gastos: gastos * 12, netoAutonomo: a.neto,
    extra: s.bruto > 0 ? facturacion / s.bruto - 1 : 0,
  };
}

export function precioHora({ netoMes, gastosMes = 0, horasSemana = 30, semanasLibres = 6, tarifaPlana = false }) {
  netoMes = money(netoMes);
  gastosMes = money(gastosMes);
  const h = int(horasSemana, 1, 80);
  const semanas = Math.max(1, 52 - int(semanasLibres, 0, 51));
  const found = facturacionNecesaria(netoMes * 12, gastosMes, tarifaPlana);
  const facturacion = found ?? 0;
  const d = netoAutonomo(facturacion, gastosMes, tarifaPlana);
  const horas = h * semanas;
  return {
    ok: found !== null,
    facturacion, horas, semanas,
    hora: facturacion / horas,
    dia: (facturacion / horas) * (h / 5),
    gastosAnual: gastosMes * 12,
    cuotaAnual: d.cuotaAnual,
    irpf: d.irpf,
    neto: d.neto,
  };
}
