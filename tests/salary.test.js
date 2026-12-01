import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SALARIES, SITUATIONS, salaryData, salaryVars, hubVars, salaryIndex, salaryLinks, salaryPath, salarySlug, calcLink } from '../src/lib/salary.js';
import { SALARY_TEXT } from '../src/lib/i18n-salary.js';
import { T } from '../src/lib/i18n.js';
import { fill } from '../src/lib/calcs.js';
import { sueldoNeto, SMI, SS } from '../src/lib/tax.js';

const names = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
const flat = (o, path = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'string' ? [[`${path}${k}`, v]] : v && typeof v === 'object' ? flat(v, `${path}${k}.`) : []));
const isHub = (key) => key.startsWith('hub.') || key === 'homeLink';
// Fields each calculator accepts from a link (SCHEMA in src/scripts/app.js, which only runs in a browser)
const ACCEPTED = {
  sueldo: ['entrada', 'bruto', 'pagas', 'contrato', 'hijos', 'menores3', 'compartidos', 'situacion'],
  paro: ['bruto', 'meses', 'hijos'],
  finiquito: ['bruto', 'alta', 'baja', 'motivo', 'pagas', 'vacaciones'],
  comparar: ['bruto', 'gastos', 'tarifaPlana'],
};

test('sueldos con página: lista ordenada, sin repetidos y con el salario mínimo', () => {
  assert.deepEqual(SALARIES, [...new Set(SALARIES)].sort((a, b) => a - b));
  assert.ok(SALARIES.includes(SMI.anual));
  for (const b of [15000, 20000, 30000, 45000, 55000, 60000, 100000]) assert.ok(SALARIES.includes(b), `falta ${b}`);
  assert.ok(SALARIES.length >= 40 && SALARIES.length <= 60);
  for (const lang of ['es', 'ca']) assert.equal(new Set(SALARIES.map((b) => salarySlug(lang, b))).size, SALARIES.length, `${lang}: direcciones repetidas`);
  assert.equal(salaryPath('es', 30000), '/sueldo-neto/30000-euros-brutos/');
  assert.equal(salaryPath('ca', 30000), '/ca/sou-net/30000-euros-bruts/');
  assert.equal(calcLink('/', { entrada: 'anual', bruto: 30000, pagas: 14 }), '/#entrada=anual&bruto=30000&pagas=14');
  // Los enlaces a las calculadoras solo llevan campos que estas aceptan
  const links = salaryLinks(30000);
  for (const [calc, state] of Object.entries({ ...links, sueldo: links.sueldo(14) })) {
    for (const key of Object.keys(state)) assert.ok(ACCEPTED[calc].includes(key), `${calc}: la calculadora no acepta «${key}»`);
  }
  assert.deepEqual(Object.keys(links.sueldo(12)).sort(), [...ACCEPTED.sueldo].sort(), 'el enlace de sueldo fija todos los campos');
});

test('sueldos con página: las cifras son las de la calculadora y lo que dicen los textos es verdad', () => {
  for (const bruto of SALARIES) {
    const d = salaryData(bruto);
    const p14 = sueldoNeto({ bruto, pagas: 14 });
    const p12 = sueldoNeto({ bruto, pagas: 12 });
    assert.equal(d.p14.netoMes, p14.netoMes, `${bruto}: neto en 14 pagas`);
    assert.equal(d.p12.netoMes, p12.netoMes, `${bruto}: neto en 12 pagas`);
    // Mismo neto anual en 12 y 14 pagas, y bruto = neto + IRPF + Seguridad Social
    assert.ok(Math.abs(p14.netoAnual - p12.netoAnual) < 0.01, `${bruto}: neto anual en 12 y 14`);
    assert.ok(Math.abs(d.netoAnual + d.irpfAnual + d.ssAnual - bruto) < 0.01, `${bruto}: el reparto suma el bruto`);
    assert.ok(Math.abs(d.pctNeto + d.pctIRPF + d.pctSS - 100) < 0.001, `${bruto}: los porcentajes suman 100`);
    // Cada paga redondea su retención al céntimo, así que la suma puede variar unos céntimos del total anual
    assert.ok(Math.abs(p14.netoMes * 12 + p14.netoExtra * 2 - p14.netoAnual) < 0.15, `${bruto}: doce nóminas y dos extras`);
    // «Si te subieran 1.000 € brutos, te llegarían X»: siempre algo, nunca los 1.000 enteros
    assert.ok(d.sube1000 > 0 && d.sube1000 < 1000, `${bruto}: subida de 1.000 €`);
    // Situaciones: la primera es la de referencia; con hijos solo cambia el IRPF y nunca se cobra menos
    assert.equal(d.situations[0].key, 'base');
    assert.equal(d.situations.length, SITUATIONS.length);
    const by = Object.fromEntries(d.situations.map((x) => [x.key, x]));
    assert.ok(by.hijo1.netoMes >= by.base.netoMes && by.hijos2.netoMes >= by.hijo1.netoMes && by.menor3.netoMes >= by.hijos2.netoMes, `${bruto}: los hijos no bajan el neto`);
    for (const [key, opts] of SITUATIONS) {
      const r = sueldoNeto({ bruto, pagas: 14, ...opts });
      // El texto dice que con hijos la Seguridad Social no cambia y que con contrato temporal sube
      if (key === 'temporal') assert.ok(r.ssMes > p14.ssMes, `${bruto}: el contrato temporal cotiza más`);
      else assert.equal(r.ssMes, p14.ssMes, `${bruto}: ${key} no cambia la Seguridad Social`);
    }
    assert.ok(by.temporal.netoMes < by.base.netoMes, `${bruto}: el contrato temporal baja el neto`);
    // Sueldos cercanos: el actual aparece una vez, todos tienen página y la diferencia sigue al bruto
    assert.equal(d.neighbours.filter((x) => x.current).length, 1);
    assert.ok(d.neighbours.length >= 3 && d.neighbours.every((x) => SALARIES.includes(x.bruto)));
    for (const x of d.neighbours) {
      if (x.current) assert.equal(x.dif, 0);
      else assert.equal(Math.sign(x.dif), Math.sign(x.bruto - bruto), `${bruto}: signo de la diferencia con ${x.bruto}`);
    }
    // Paro: tres años cotizados dan doce meses; si los dos tramos cobran lo mismo es porque se llega al máximo
    assert.equal(d.paro.mesesPrestacion, 12);
    assert.ok(d.paro.neto70 > 0 && d.paro.neto60 > 0 && d.paro.neto60 <= d.paro.neto70);
    assert.equal(d.paroTope, d.paro.neto70 === d.paro.neto60);
    if (d.paroTope) assert.equal(d.paro.tope, 'max', `${bruto}: mismo importe solo con el máximo`);
    // Autónomo: hay que facturar más que el bruto; la empresa paga más que el bruto
    assert.ok(d.auto.ok && d.auto.extra > 0, `${bruto}: facturación mayor que el bruto`);
    assert.ok(d.auto.coste > bruto);
    // Salario mínimo y cotización de solidaridad: cada aviso sale solo donde toca
    assert.equal(d.bajoSMI, bruto < SMI.anual);
    assert.equal(d.esSMI, bruto === SMI.anual);
    assert.equal(d.solidaridad, bruto / 12 > SS.baseMax, `${bruto}: cotización de solidaridad`);
  }
  // El caso sin retención existe y es el más bajo de la lista
  assert.equal(salaryData(SALARIES[0]).p14.tipoIRPF, 0);
  assert.ok(salaryData(30000).p14.tipoIRPF > 0);
  assert.equal(salaryIndex().length, SALARIES.length);
});

test('sueldos con página: ningún texto queda con una cifra sin rellenar, en ninguno de los dos idiomas', () => {
  const es = flat(SALARY_TEXT.es);
  const ca = Object.fromEntries(flat(SALARY_TEXT.ca));
  assert.equal(es.length, Object.keys(ca).length, 'mismas claves en los dos idiomas');
  for (const [key, text] of es) {
    assert.ok(key in ca, `falta ${key} en catalán`);
    assert.deepEqual(names(text).sort(), names(ca[key]).sort(), `${key}: variables distintas`);
  }
  for (const lang of ['es', 'ca']) {
    const { locale, year } = T[lang];
    const texts = flat(SALARY_TEXT[lang]);
    const hub = hubVars(locale, year);
    for (const [key, text] of texts.filter(([k]) => isHub(k))) {
      for (const n of names(text)) assert.ok(n in hub, `${lang}/${key}: {${n}} no existe en la tabla general`);
      assert.ok(!/\{\w+\}/.test(fill(text, hub)));
    }
    for (const bruto of SALARIES) {
      const vars = salaryVars(bruto, locale, year);
      for (const [key, text] of texts.filter(([k]) => !isHub(k))) {
        for (const n of names(text)) assert.ok(n in vars && String(vars[n]).trim() !== '', `${lang}/${key}: {${n}} sin valor para ${bruto}`);
      }
      // Títulos y descripciones dentro de lo que muestra un buscador
      const title = fill(SALARY_TEXT[lang].title, vars);
      assert.ok(title.length <= 52, `${lang}/${bruto}: título de ${title.length} caracteres`);
      assert.ok(fill(SALARY_TEXT[lang].description, vars).length <= 158, `${lang}/${bruto}: descripción larga`);
    }
    assert.ok(fill(SALARY_TEXT[lang].hub.title, hub).length <= 52, `${lang}: título de la tabla general`);
    for (const [key] of SITUATIONS) assert.ok(SALARY_TEXT[lang].situations.rows[key], `${lang}: falta la etiqueta de «${key}»`);
    assert.deepEqual(SALARY_TEXT[lang].cross.items.map((x) => x.key), ['paro', 'finiquito', 'comparar']);
    assert.ok(SALARY_TEXT[lang].cross.items[0].textTope, `${lang}: falta el texto del paro con el máximo`);
  }
});
