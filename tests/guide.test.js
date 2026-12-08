import { test } from 'node:test';
import assert from 'node:assert/strict';
import { T, CALCS, LANGS } from '../src/lib/i18n.js';
import { GUIDE } from '../src/lib/i18n-guide.js';
import { CASES, guideCases, guideVars } from '../src/lib/guide.js';
import { DEFAULTS } from '../src/lib/calcs.js';
import { YEAR_VARS } from '../src/lib/yeartext.js';
import { sueldoNeto, finiquito, prestacionParo, cuotaAutonomo, asalariadoOAutonomo } from '../src/lib/tax.js';

const names = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
// Intl writes amounts with non-breaking spaces
const plain = (s) => String(s).replace(/\s/g, ' ');
const filled = (v) => v != null && String(v).trim() !== '';

test('casos resueltos: cada cifra de los textos sale de la calculadora', () => {
  for (const lang of LANGS) {
    const locale = T[lang].locale;
    for (const calc of CALCS) {
      const g = GUIDE[lang][calc]?.guide;
      assert.ok(g, `${lang}/${calc}: falta la guía`);
      const cases = guideCases(calc, locale);
      assert.equal(g.cases.length, CASES[calc].length, `${lang}/${calc}: número de casos`);
      cases.forEach((k, i) => {
        assert.equal(k.rows.length, g.rows.length, `${lang}/${calc}: filas del caso ${i + 1}`);
        k.rows.forEach((v, j) => assert.ok(filled(v), `${lang}/${calc}: fila ${j + 1} vacía en el caso ${i + 1}`));
        for (const part of ['title', 'sub', 'text']) {
          for (const n of names(g.cases[i][part])) {
            assert.ok(filled(k.vars[n]), `${lang}/${calc}: {${n}} sin valor en el caso ${i + 1} (${part})`);
            // A sentence must never be built on a missing amount
            assert.notEqual(plain(k.vars[n]), '—', `${lang}/${calc}: {${n}} es «—» en el caso ${i + 1} (${part})`);
          }
        }
      });
      const vars = guideVars(calc, locale);
      const texts = [...g.terms.items.map((x) => x[1]), ...T[lang][calc].faq.map((x) => x[1]), ...GUIDE[lang][calc].faq.map((x) => x[1])];
      for (const s of texts) for (const n of names(s)) assert.ok(filled(vars[n]), `${lang}/${calc}: {${n}} sin valor`);
    }
  }
});

test('casos resueltos: castellano y catalán tienen la misma estructura', () => {
  for (const calc of CALCS) {
    const a = GUIDE.es[calc];
    const b = GUIDE.ca[calc];
    assert.equal(a.guide.rows.length, b.guide.rows.length, `${calc}: filas`);
    assert.equal(a.guide.terms.items.length, b.guide.terms.items.length, `${calc}: términos`);
    a.guide.terms.items.forEach((x, i) => assert.deepEqual(names(x[1]).sort(), names(b.guide.terms.items[i][1]).sort(), `${calc}: variables del término ${i + 1}`));
    assert.equal(a.faq.length, b.faq.length, `${calc}: preguntas`);
    a.guide.cases.forEach((k, i) => {
      for (const part of ['title', 'sub', 'text']) {
        assert.deepEqual(names(k[part]).sort(), names(b.guide.cases[i][part]).sort(), `${calc}: variables del caso ${i + 1} (${part})`);
      }
    });
    a.faq.forEach((x, i) => assert.deepEqual(names(x[1]).sort(), names(b.faq[i][1]).sort(), `${calc}: variables de la pregunta ${i + 1}`));
  }
});

// The sentences state things about each example. If someone changes a case or a rule, these fail
// instead of leaving a false sentence on the page.
test('casos resueltos: lo que afirma cada frase es verdad', () => {
  const st = (calc, i) => ({ ...DEFAULTS[calc], ...CASES[calc][i] });

  // Sueldo: «con dos hijos» baja la retención; en 12 pagas no hay extra y al año se cobra lo mismo
  const hijos = st('sueldo', 1);
  assert.equal(hijos.hijos, 2);
  const con = sueldoNeto({ ...hijos, pagas: +hijos.pagas });
  const sin = sueldoNeto({ ...hijos, pagas: +hijos.pagas, hijos: 0 });
  assert.ok(con.tipoIRPF < sin.tipoIRPF && con.netoMes > sin.netoMes, 'los hijos bajan la retención');
  assert.equal(con.ssMes, sin.ssMes, 'los hijos no cambian la Seguridad Social');
  const doce = st('sueldo', 2);
  assert.equal(+doce.pagas, 12);
  assert.ok(Math.abs(sueldoNeto({ bruto: doce.bruto, pagas: 12 }).netoAnual - sueldoNeto({ bruto: doce.bruto, pagas: 14 }).netoAnual) < 0.01, 'mismo neto anual en 12 y 14 pagas');
  assert.equal(+st('sueldo', 0).pagas, 14);

  // Finiquito: baja voluntaria sin indemnización; objetivo en 12 pagas sin pagas pendientes; improcedente desde 2008 con tramo de 45 días
  const [vol, obj, imp] = [0, 1, 2].map((i) => finiquito(st('finiquito', i)));
  assert.equal(st('finiquito', 0).motivo, 'voluntaria');
  assert.equal(vol.indemnizacion, 0);
  assert.ok(vol.pagasImporte > 0 && vol.vacImporte > 0);
  assert.equal(st('finiquito', 1).motivo, 'objetivo');
  assert.equal(+st('finiquito', 1).pagas, 12);
  assert.equal(obj.pagasImporte, 0);
  assert.equal(obj.diasPorAnio, 20);
  assert.equal(st('finiquito', 2).motivo, 'improcedente');
  assert.ok(st('finiquito', 2).alta.startsWith('2008-'), 'la frase dice «desde 2008»');
  assert.ok(imp.mixta && !imp.topeAplicado, 'tramos de 45 y 33 días, sin llegar al tope');
  assert.equal(imp.exenta, imp.indemnizacion);

  // Paro: 12 meses cotizados dan 4 meses, todos al 70 %; 30 meses pasan al 60 %; el tercero cobra el máximo
  const [corto, medio, tope] = [0, 1, 2].map((i) => prestacionParo(st('paro', i)));
  assert.equal(st('paro', 0).meses, 12);
  assert.equal(corto.dias, 120);
  assert.equal(corto.tope, null);
  assert.equal(st('paro', 1).meses, 30);
  assert.equal(st('paro', 1).hijos, 1);
  assert.ok(medio.dias > 180 && medio.tope === null && medio.neto60 < medio.neto70);
  assert.equal(st('paro', 2).meses, 72);
  assert.equal(st('paro', 2).hijos, 2);
  assert.equal(tope.tope, 'max');
  assert.equal(tope.dias, 720);
  assert.equal(tope.neto70, tope.neto60);

  // Autónomos: el primero paga la tarifa plana y sin ella pagaría más; los otros dos, la cuota de su tramo
  const [plana, medioA, altoA] = [0, 1, 2].map((i) => cuotaAutonomo(st('autonomos', i)));
  assert.ok(st('autonomos', 0).tarifaPlana && plana.cuota < plana.cuotaTabla);
  assert.ok(!st('autonomos', 1).tarifaPlana && medioA.cuota === medioA.cuotaTabla);
  assert.ok(!st('autonomos', 2).tarifaPlana && altoA.tramo > medioA.tramo);

  // Factura: 15 %, 7 % y calculada desde el total con 21 % y 15 % (total ÷ 1,06)
  assert.deepEqual([0, 1, 2].map((i) => [st('factura', i).iva, st('factura', i).irpf, st('factura', i).modo]), [[21, 15, 'base'], [21, 7, 'base'], [21, 15, 'total']]);
  const [, , desdeTotal] = guideCases('factura', 'es-ES');
  assert.equal(plain(desdeTotal.vars.total), '1.500,00 €');

  // Hora: semanas libres y horas que nombran las frases
  assert.equal(st('hora', 0).horasSemana, 25);
  assert.equal(st('hora', 2).semanasLibres, 8);

  // Comparar: hay que facturar más que el bruto, y la diferencia se reduce al subir el sueldo
  const extras = [0, 1, 2].map((i) => asalariadoOAutonomo(st('comparar', i)).extra);
  assert.ok(extras.every((x) => x > 0), 'siempre más que el bruto');
  assert.ok(extras[0] > extras[1] && extras[1] > extras[2], 'la diferencia baja con el sueldo');

  // Cifras que citan las preguntas: el ejemplo de 2.500 € y 400 € y el de 30.000 € con los gastos por defecto
  assert.deepEqual([DEFAULTS.autonomos.ingresos, DEFAULTS.autonomos.gastos], [2500, 400]);
  assert.equal(DEFAULTS.comparar.gastos, 150);
  assert.equal(plain(guideVars('autonomos', 'es-ES').tarifaPlana), plain(YEAR_VARS.tarifaPlana));
});
