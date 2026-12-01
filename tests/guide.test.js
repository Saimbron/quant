import { test } from 'node:test';
import assert from 'node:assert/strict';
import { T, CALCS, LANGS } from '../src/lib/i18n.js';
import { CASES, guideCases, guideVars } from '../src/lib/guide.js';

const names = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
// Intl writes amounts with non-breaking spaces
const plain = (s) => String(s).replace(/\s/g, ' ');

test('casos resueltos: cada cifra de los textos sale de la calculadora', () => {
  for (const lang of LANGS) {
    const t = T[lang];
    for (const calc of CALCS) {
      const g = t[calc].guide;
      assert.ok(g, `${lang}/${calc}: falta la guía`);
      const cases = guideCases(calc, t.locale);
      assert.equal(g.cases.length, CASES[calc].length, `${lang}/${calc}: número de casos`);
      cases.forEach((k, i) => {
        assert.equal(k.rows.length, g.rows.length, `${lang}/${calc}: filas del caso ${i + 1}`);
        k.rows.forEach((v, j) => assert.ok(String(v).trim(), `${lang}/${calc}: fila ${j + 1} vacía en el caso ${i + 1}`));
        for (const part of ['title', 'sub', 'text']) {
          for (const n of names(g.cases[i][part])) {
            assert.ok(k.vars[n] != null && String(k.vars[n]).trim(), `${lang}/${calc}: {${n}} sin valor en el caso ${i + 1} (${part})`);
          }
        }
      });
      const vars = guideVars(calc, t.locale);
      const texts = [...g.terms.items.map((x) => x[1]), ...t[calc].faq.map((x) => x[1])];
      for (const s of texts) for (const n of names(s)) assert.ok(vars[n] != null && String(vars[n]).trim(), `${lang}/${calc}: {${n}} sin valor`);
    }
  }
});

test('casos resueltos: castellano y catalán tienen la misma estructura', () => {
  for (const calc of CALCS) {
    const a = T.es[calc];
    const b = T.ca[calc];
    assert.equal(a.guide.rows.length, b.guide.rows.length, `${calc}: filas`);
    assert.equal(a.guide.terms.items.length, b.guide.terms.items.length, `${calc}: términos`);
    assert.equal(a.faq.length, b.faq.length, `${calc}: preguntas`);
    a.guide.cases.forEach((k, i) => {
      for (const part of ['title', 'sub', 'text']) {
        assert.deepEqual(names(k[part]).sort(), names(b.guide.cases[i][part]).sort(), `${calc}: variables del caso ${i + 1} (${part})`);
      }
    });
    a.faq.forEach((x, i) => assert.deepEqual(names(x[1]).sort(), names(b.faq[i][1]).sort(), `${calc}: variables de la pregunta ${i + 1}`));
  }
});

test('casos resueltos: las cuentas de cada ejemplo cuadran', () => {
  const [, conHijos, doce] = guideCases('sueldo', 'es-ES');
  assert.notEqual(plain(conHijos.vars.difMes), '0,00 €', 'los hijos deben bajar la retención');
  assert.equal(doce.vars.extra, '—');
  const [, , tope] = guideCases('paro', 'es-ES');
  assert.equal(tope.vars.neto70, tope.vars.neto60); // con el máximo, el 70 % y el 60 % cobran lo mismo
  const [plana] = guideCases('autonomos', 'es-ES');
  assert.equal(plain(plana.vars.cuota), '88,64 €');
  const [, , desdeTotal] = guideCases('factura', 'es-ES');
  assert.equal(plain(desdeTotal.vars.total), '1.500,00 €');
});
