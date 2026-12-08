// Reglas de 2027 publicadas en el BOE, comprobadas sin cambiar el año de la web (withYear).
import test from 'node:test';
import assert from 'node:assert/strict';
import { sueldoNeto, retencionIRPF, cuotaAutonomo, netoAutonomo, prestacionParo, asalariadoOAutonomo, withYear, YEAR } from '../src/lib/tax.js';
import { PARAMS } from '../src/lib/params.js';
import { DEFAULT_YEAR } from '../src/lib/year.js';

const en = (year, fn) => withYear(year, fn);

test('el año por defecto tiene parámetros y withYear no deja el año cambiado', () => {
  assert.ok(PARAMS[DEFAULT_YEAR]);
  const antes = sueldoNeto({ bruto: 20000 }).netoAnual;
  en(2027, () => sueldoNeto({ bruto: 20000 }));
  assert.throws(() => en(2027, () => { throw new Error('x'); }));
  assert.equal(sueldoNeto({ bruto: 20000 }).netoAnual, antes);
  assert.throws(() => en(1999, () => 1), /No hay parámetros/);
  assert.equal(YEAR, Number(process.env.QUANT_YEAR) || DEFAULT_YEAR);
});

test('2027: quien cobra el salario mínimo no tiene retención (art. 85.3 del Reglamento del IRPF)', () => {
  const smi = PARAMS[2027].smi.anual;
  assert.equal(smi, 18004);
  assert.equal(PARAMS[2027].smi.mes * 14, smi);
  const s = en(2027, () => sueldoNeto({ bruto: smi, pagas: 14 }));
  assert.equal(s.tipoIRPF, 0);
  assert.equal(s.irpfAnual, 0);
  // Cotiza el 6,52 %: 4,70 + 1,55 + 0,10 + 0,17 de MEI
  assert.ok(Math.abs(s.tipoSS - 0.0652) < 1e-12);
  // Con las reglas de 2026 ese mismo sueldo sí tendría retención
  assert.ok(en(2026, () => sueldoNeto({ bruto: smi })).tipoIRPF > 0);
});

test('2027: la deducción baja 0,2 € por euro desde 18.004 € y se agota en 23.171,89 €', () => {
  const d = PARAMS[2027].deduccion;
  // El punto donde se agota es el que da la propia fórmula
  assert.ok(Math.abs(d.importe - d.pendiente * (d.fin - d.hasta)) < 0.01);
  const cuota = (year, bruto) => en(year, () => {
    const cotizaciones = sueldoNeto({ bruto }).ssAnual;
    return retencionIRPF({ bruto, cotizaciones }).cuota;
  });
  // Nunca sale una retención negativa
  for (let bruto = 16000; bruto <= 24000; bruto += 250) {
    const r = en(2027, () => sueldoNeto({ bruto }));
    assert.ok(r.irpfAnual >= 0 && r.tipoIRPF >= 0, `retención negativa con ${bruto}`);
  }
  // Cerca del final la rebaja es la de la fórmula: 1.033,58 − 0,2 × (23.000 − 18.004) = 34,38 €
  // (el margen es el del tipo, que se trunca a dos decimales)
  const sin = (bruto) => en(2027, () => withDeduccion(false, () => cuota(2027, bruto)));
  assert.ok(Math.abs(sin(23000) - cuota(2027, 23000) - 34.38) < 23000 * 0.0001 + 0.02, `rebaja de ${sin(23000) - cuota(2027, 23000)}`);
  // Más abajo se nota menos de lo que dice la fórmula (434,38 € con 21.000 €), porque a esos sueldos ya
  // los protegía el límite del 43 %, que se aplica después (art. 85.4)
  const rebaja = sin(21000) - cuota(2027, 21000);
  assert.ok(rebaja > 0 && rebaja < 434.38, `rebaja de ${rebaja}`);
  // Por encima de 23.171,89 € la retención solo cambia por el MEI
  assert.equal(cuota(2027, 30000), en(2027, () => withDeduccion(false, () => cuota(2027, 30000))));
  // La retención no baja cuando el sueldo sube
  let prev = -1;
  for (let bruto = 15000; bruto <= 26000; bruto += 100) {
    const c = cuota(2027, bruto);
    assert.ok(c >= prev - 0.01, `la retención baja al subir a ${bruto}`);
    prev = c;
  }
});

test('2027: casos resueltos a mano, que fijan el orden de las operaciones', () => {
  // 20.000 € en 12 pagas, indefinido y sin hijos. Cotizaciones 108,66 € al mes; reducción 1.198,62 €;
  // base 15.497,46 €; cuota 2.042,39 − 634,38 = 1.408,01 €; el límite del 43 % (1.773,32 €) no llega a actuar
  const s = en(2027, () => sueldoNeto({ bruto: 20000, pagas: 12 }));
  assert.equal(s.tipoIRPF, 7.04);
  assert.equal(Math.round(s.netoMes * 100) / 100, 1440.68);
  // 18.004 €: cuota 1.033,53 € frente a una deducción de 1.033,58 € → 0 %; neto de 1.402,50 € en 12 pagas
  const smi = en(2027, () => sueldoNeto({ bruto: 18004, pagas: 12 }));
  assert.equal(smi.tipoIRPF, 0);
  assert.equal(Math.round(smi.netoMes * 100) / 100, 1402.5);
  // Con contrato de menos de un año sigue el mínimo del 2 % (art. 86.2 del Reglamento)
  assert.equal(en(2027, () => sueldoNeto({ bruto: 18004, temporal: true })).tipoIRPF, 2);
  // En el límite de la deducción no hay salto: 23.171,88, ,89 y ,90 € retienen lo mismo
  const tipos = [23171.88, 23171.89, 23171.9].map((bruto) => en(2027, () => sueldoNeto({ bruto })).tipoIRPF);
  assert.ok(tipos[0] === tipos[1] && tipos[1] === tipos[2]);
});

// Quita o pone la deducción en nómina de 2027 para medir su efecto
function withDeduccion(on, fn) {
  const d = PARAMS[2027].deduccion;
  const antes = d.enNomina;
  d.enNomina = on;
  try { return fn(); } finally { d.enNomina = antes; }
}

test('2027: el MEI sube a 0,17 % para el trabajador, 0,83 % para la empresa y 1 % para el autónomo', () => {
  const a = en(2026, () => sueldoNeto({ bruto: 40000 }));
  const b = en(2027, () => sueldoNeto({ bruto: 40000 }));
  assert.equal(a.lineas.mei, 5);
  assert.equal(b.lineas.mei, 5.67);
  assert.equal(b.lineas.comunes, a.lineas.comunes);
  assert.ok(Math.abs(PARAMS[2027].ss.mei + PARAMS[2027].empresa.mei - 0.01) < 1e-12);
  assert.ok(Math.abs(PARAMS[2026].ss.mei + PARAMS[2026].empresa.mei - 0.009) < 1e-12);
  // Autónomo: 31,6 % sobre la misma base
  const c26 = en(2026, () => cuotaAutonomo({ ingresos: 2000, gastos: 0 }));
  const c27 = en(2027, () => cuotaAutonomo({ ingresos: 2000, gastos: 0 }));
  assert.equal(c26.base, c27.base);
  assert.equal(c27.cuota, Math.round(c27.base * 0.316 * 100) / 100);
  assert.ok(c27.cuota > c26.cuota);
  // La empresa paga más por el mismo sueldo
  assert.ok(en(2027, () => asalariadoOAutonomo({ bruto: 30000 })).coste > en(2026, () => asalariadoOAutonomo({ bruto: 30000 })).coste);
});

test('2027: gastos de difícil justificación al 5 % con tope de 2.000 €, y cotización de solidaridad más alta', () => {
  assert.deepEqual(PARAMS[2027].dificil, { tipo: 0.05, tope: 2000 });
  assert.deepEqual(PARAMS[2026].dificil, { tipo: 0.1, tope: 3000 });
  // Con la misma facturación, en 2027 queda menos neto: sube la cuota y baja el gasto deducible
  assert.ok(en(2027, () => netoAutonomo(40000, 200).neto) < en(2026, () => netoAutonomo(40000, 200).neto));
  const s26 = en(2026, () => sueldoNeto({ bruto: 120000 }));
  const s27 = en(2027, () => sueldoNeto({ bruto: 120000 }));
  assert.ok(s27.lineas.solidaridad > s26.lineas.solidaridad);
  // Lo que no cambia: el paro bruto, que depende del IPREM
  assert.equal(en(2027, () => prestacionParo({ bruto: 30000 })).bruto70, en(2026, () => prestacionParo({ bruto: 30000 })).bruto70);
});

test('2027: lo que falta por publicar está apuntado y se calcula con la cifra de 2026', () => {
  const p = PARAMS[2027];
  assert.ok(p.pendiente.includes('baseMax') && p.pendiente.includes('tablaAutonomos'));
  assert.equal(p.ss.baseMax, PARAMS[2026].ss.baseMax);
  assert.equal(p.autonomos.tramos, PARAMS[2026].autonomos.tramos);
  assert.equal(PARAMS[2026].pendiente.length, 0);
});
