// Parámetros de cada año (España, territorio común). Las reglas de cálculo están en tax.js.
// Cada cifra lleva su norma. Lo que aún no se ha publicado para un año se arrastra del anterior y se
// apunta en `pendiente`, para que la web lo diga y para revisarlo antes de cambiar de año (year.js).

// Autónomos: tabla de 2025, prorrogada mientras no haya Presupuestos (RDL 3/2026, art. 3.4; Orden
// PJC/297/2026, art. 15). `desde` incluido, `hasta` excluido salvo en la tabla reducida, que va «hasta» cada tope.
const TRAMOS_AUTONOMOS = [
  { hasta: 670, base: 653.59 },
  { hasta: 900, base: 718.95 },
  { hasta: 1166.7, base: 849.67 },
  { hasta: 1300, base: 950.98 },
  { hasta: 1500, base: 960.78 },
  { hasta: 1700, base: 960.78 },
  { hasta: 1850, base: 1143.79 },
  { hasta: 2030, base: 1209.15 },
  { hasta: 2330, base: 1274.51 },
  { hasta: 2760, base: 1356.21 },
  { hasta: 3190, base: 1437.91 },
  { hasta: 3620, base: 1519.61 },
  { hasta: 4050, base: 1601.31 },
  { hasta: 6000, base: 1732.03 },
  { hasta: Infinity, base: 1928.1 },
];

// 2026. Fuentes: Orden PJC/297/2026 (bases, tipos y cotización de solidaridad), RDL 3/2026, algoritmo de
// retenciones de la AEAT de 2026 (versión del 10 de septiembre), RD 126/2026 (salario mínimo).
const Y2026 = {
  year: 2026,
  // Cotización del trabajador
  ss: {
    comunes: 0.047,
    desempleoIndefinido: 0.0155,
    desempleoTemporal: 0.016,
    fp: 0.001,
    mei: 0.0015,
    baseMax: 5101.2,
  },
  // Cotización de la empresa: contingencias comunes, desempleo (indefinido), FOGASA, formación profesional
  // y MEI. Sin accidentes de trabajo, que depende de la actividad.
  empresa: { comunes: 0.236, desempleo: 0.055, fogasa: 0.002, fp: 0.006, mei: 0.0075 },
  // Cotización de solidaridad sobre lo que supera la base máxima: [tramo en proporción de la base máxima,
  // tipo total]. El trabajador paga una sexta parte y la empresa el resto.
  solidaridad: [
    [0.1, 0.0115],
    [0.5, 0.0125],
    [Infinity, 0.0146],
  ],
  // Salario mínimo interprofesional en 14 pagas (solo se usa en los textos)
  smi: { mes: 1221, anual: 17094 },
  // Deducción por rentas del trabajo bajas. En 2026 se aplica en la declaración anual, no en la nómina.
  deduccion: { importe: 590.89, enNomina: false },
  // Gastos de difícil justificación en estimación directa simplificada: el 5 % con tope de 2.000 € del
  // art. 30.2.ª del Reglamento del IRPF, que el RDL 43/2026 sube al 10 % y 3.000 € solo para 2026
  // (disposición adicional 67.ª de la Ley del IRPF).
  dificil: { tipo: 0.1, tope: 3000 },
  autonomos: {
    tramos: TRAMOS_AUTONOMOS,
    tipo: 0.315, // 30,6 % + MEI 0,9 %
    mei: 0.009,
    tarifaPlana: 88.64, // 80 € + MEI
    baseMinSocietario: 1424.4,
    pluriactividad: 17323.68,
  },
  iprem: 600, // prorrogado (Ley 31/2022, DA 90.ª)
  pendiente: [],
};

// 2027. Publicado a 8 de diciembre de 2026:
// - Salario mínimo: RD 1013/2026 (BOE-A-2026-24189), 1.286 € en 14 pagas.
// - Deducción en la nómina: RDL 38/2026, arts. 5 y 6 (convalidado el 26-11-2026): disposición adicional
//   61.ª de la Ley del IRPF y nuevo art. 85.3 del Reglamento.
// - MEI: 1 punto, 0,83 la empresa y 0,17 el trabajador (LGSS, disposición transitoria 43.ª).
// - Cotización de solidaridad: 1,38 %, 1,5 % y 1,75 % (LGSS, disposición transitoria 42.ª).
// - Gastos de difícil justificación: vuelve la regla general del 5 % y 2.000 €.
// Lo demás sigue como en 2026 mientras no se publique otra cosa; ver `pendiente`.
const Y2027 = {
  ...Y2026,
  year: 2027,
  ss: { ...Y2026.ss, mei: 0.0017 },
  empresa: { ...Y2026.empresa, mei: 0.0083 },
  solidaridad: [
    [0.1, 0.0138],
    [0.5, 0.015],
    [Infinity, 0.0175],
  ],
  smi: { mes: 1286, anual: 18004 },
  // 1.033,58 € hasta 18.004 € brutos; desde ahí baja 0,2 € por cada euro hasta agotarse en 23.171,89 €
  deduccion: { importe: 1033.58, enNomina: true, hasta: 18004, fin: 23171.89, pendiente: 0.2 },
  dificil: { tipo: 0.05, tope: 2000 },
  autonomos: {
    ...Y2026.autonomos,
    tipo: 0.316, // 30,6 % + MEI 1 %
    mei: 0.01,
    tarifaPlana: 89.6, // 80 € + MEI, si se mantienen los 80 €
  },
  // Sin publicar todavía: se calculan con la cifra de 2026
  pendiente: ['baseMax', 'algoritmo', 'tablaAutonomos', 'tarifaPlana', 'baseMinSocietario', 'pluriactividad'],
};

export const PARAMS = { 2026: Y2026, 2027: Y2027 };
