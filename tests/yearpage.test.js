// Página «Nómina 2027»: las cifras salen del motor y lo que dicen las frases es verdad.
import test from 'node:test';
import assert from 'node:assert/strict';
import { YEAR_TEXT } from '../src/lib/i18n-year.js';
import { yearRows, yearPageVars, smiChange, otherReading, ROWS, CHANGE } from '../src/lib/yearpage.js';
import { PARAMS } from '../src/lib/params.js';
import { withYear, sueldoNeto } from '../src/lib/tax.js';

const names = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
const plain = (s) => String(s).replace(/\s/g, ' ');
const strings = (node) => (typeof node === 'string' ? [node] : node && typeof node === 'object' ? Object.values(node).flatMap(strings) : []);

test('nómina 2027: ningún texto queda con una cifra sin rellenar, en ninguno de los dos idiomas', () => {
  for (const [lang, locale] of [['es', 'es-ES'], ['ca', 'ca-ES']]) {
    const vars = { ...yearPageVars(locale), fecha: 'x' };
    for (const text of strings(YEAR_TEXT[lang])) {
      for (const key of names(text)) assert.ok(vars[key] != null && String(vars[key]).trim() !== '', `${lang}: falta {${key}} en «${text.slice(0, 60)}»`);
    }
    assert.ok(YEAR_TEXT[lang].title.length <= 52, `${lang}: título de ${YEAR_TEXT[lang].title.length} caracteres`);
  }
  assert.deepEqual(Object.keys(YEAR_TEXT.es), Object.keys(YEAR_TEXT.ca));
  assert.equal(YEAR_TEXT.es.faq.length, YEAR_TEXT.ca.faq.length);
});

test('nómina 2027: la tabla compara el mismo bruto con las reglas de cada año', () => {
  const rows = yearRows();
  assert.equal(rows.length, ROWS.length);
  for (const r of rows) {
    assert.equal(r.antes, withYear(CHANGE.from, () => sueldoNeto({ bruto: r.bruto, pagas: 12 }).netoMes));
    assert.equal(r.despues, withYear(CHANGE.to, () => sueldoNeto({ bruto: r.bruto, pagas: 12 }).netoMes));
  }
  assert.equal(rows.filter((r) => r.esSMI).length, 1);
  assert.equal(rows[0].bruto, PARAMS[2027].smi.anual);
});

test('nómina 2027: lo que afirman las frases', () => {
  const rows = yearRows();
  const fin = PARAMS[2027].deduccion.fin;
  // «Por debajo de 23.171,89 € se nota la deducción; por encima, baja menos de un euro al mes por el MEI»
  for (const r of rows) {
    if (r.bruto < fin) assert.ok(r.difMes > 0, `${r.bruto} debería ganar`);
    else assert.ok(r.difMes < 0 && r.difMes > -1.05, `${r.bruto}: diferencia de ${r.difMes}`);
  }
  // «Con el salario mínimo la retención queda en cero», y en 2026 sí la había
  const smi = smiChange();
  assert.equal(smi.despues.tipoIRPF, 0);
  assert.ok(smi.antes.tipoIRPF > 0);
  assert.ok(smi.difMes > 0 && smi.difExtra > 0);
  // «Con sueldos más altos la retención prácticamente no cambia»: menos de tres centésimas de tipo
  for (const r of rows.filter((x) => x.bruto > fin)) assert.ok(Math.abs(r.tipoDespues - r.tipoAntes) < 0.03);
  const v = yearPageVars('es-ES');
  // «Sube dos centésimas para el trabajador»; «del 20 % al 19 %» no depende del motor
  assert.equal(plain(v.mei26), '0,15 %');
  assert.equal(plain(v.mei27), '0,17 %');
  assert.equal(plain(v.meiE26), '0,75 %');
  assert.equal(plain(v.meiE27), '0,83 %');
  assert.equal(plain(v.meiEj), '0,50 €');
  assert.equal(plain(v.smi27), '1.286 €');
  assert.equal(plain(v.smiSube), '5,3 %');
  assert.equal(plain(v.smiSubeEur), '65 €');
  assert.equal(plain(v.smi27x12), '1.500,33 €');
  assert.equal(plain(v.ded), '1.033,58 €');
  assert.equal(plain(v.dedFin), '23.171,89 €');
  assert.equal(plain(v.sol27a), '1,38 %');
  assert.equal(plain(v.sol27b), '1,75 %');
  assert.equal(plain(v.meiA26), '0,9 %');
  assert.equal(plain(v.meiA27), '1 %');
  assert.equal(plain(v.tipoA27), '31,6 %');
  assert.equal(plain(v.dificil26), '10 %');
  assert.equal(plain(v.dificil27), '5 %');
  // «Por encima y hasta 61.214 €, la nómina baja unos céntimos, como mucho en torno a un euro al mes»
  for (let bruto = 23200; bruto <= 61214; bruto += 100) {
    const dif = withYear(2027, () => sueldoNeto({ bruto, pagas: 12 }).netoMes) - withYear(2026, () => sueldoNeto({ bruto, pagas: 12 }).netoMes);
    assert.ok(dif < 0.005 && dif > -1.05, `${bruto}: ${dif}`);
  }
  // «Si Hacienda lo hiciera al revés, entre 18.000 y 22.600 € el neto sería hasta 27 € al mes mayor»
  const otra = otherReading();
  assert.ok(otra.max > 20 && otra.max < 30 && otra.desde >= 18004 && otra.hasta < 23171.89);
  assert.equal(plain(v.otraMax), '27 €');
  // «37,36 € por paga eran retención» en la nómina del salario mínimo de 2026
  assert.equal(plain(v.smiRet26), '37,36 €');
  // «Solo afecta a los sueldos de más de 61.214 € al año»
  assert.equal(plain(v.baseMaxAnual), '61.214 €');
  assert.ok(ROWS.every((b) => b / 12 <= PARAMS[2026].ss.baseMax), 'ninguna fila de la tabla depende de la base máxima pendiente');
});
