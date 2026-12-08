// Texts of the page "what changes in the payslip in 2027". Figures in {braces} are filled in from
// src/lib/yearpage.js. What is written out here was checked against the BOE on 8 December 2026:
//   - Real Decreto 1013/2026 (BOE-A-2026-24189): minimum wage of 2027.
//   - Real Decreto-ley 38/2026 (BOE-A-2026-24120, validated by Congress on 26-11-2026, BOE-A-2026-25021):
//     disposición adicional 61.ª of the IRPF Act and new article 85.3 of its Regulation.
//   - LGSS, disposiciones transitorias 42.ª and 43.ª: solidarity contribution and MEI of 2027.
//   - Real Decreto-ley 43/2026 (BOE-A-2026-24701): self-employed measures, NOT yet validated on that date.
// Review when the pending items are published and when the site moves to 2027 (src/lib/year.js).
import { Y } from './yeartext.js';

const BOE = {
  smi: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24189',
  deduccion: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24120',
  lgss: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724',
  autonomos: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24701',
};

const es = {
  title: 'Nómina 2027: SMI, IRPF y cuánto cambia tu neto',
  description: 'SMI 2027: {smi27} al mes. Deducción de hasta {ded} en la nómina de los sueldos bajos y MEI al {mei27}. Lo publicado en el BOE y cuánto cambia tu neto.',
  crumbs: ['Sueldo neto', 'Nómina 2027'],
  h1: ['Tu nómina', 'en 2027'],
  lead: 'Lo que ya está publicado en el BOE para 2027 y cuánto cambia el neto de cada sueldo. Revisado el {fecha}.',
  changes: {
    heading: ['Lo que cambia', 'el 1 de enero'],
    source: 'Ver en el BOE',
    items: [
      { key: 'smi', term: 'Salario mínimo: {smi27} al mes', text: 'Sube de {smi26} a {smi27} al mes en 14 pagas: {smiAnual27} al año, un {smiSube} más. Lo fija el Real Decreto 1013/2026.', href: BOE.smi },
      { key: 'deduccion', term: 'Sueldos bajos: la deducción llega a la nómina', text: 'Hasta ahora, quien cobraba poco recuperaba parte del IRPF al hacer la declaración. Desde 2027 la empresa lo resta ya de la retención: hasta {ded} al año con sueldos de hasta {dedHasta}, y cada vez menos hasta desaparecer en {dedFin}. Con el salario mínimo la retención queda en cero (con un contrato de menos de un año sigue el mínimo del 2 %). Lo regula el Real Decreto-ley 38/2026, ya convalidado por el Congreso.', href: BOE.deduccion },
      { key: 'mei', term: 'MEI: del {mei26} al {mei27}', text: 'El Mecanismo de Equidad Intergeneracional sube dos centésimas para el trabajador. La empresa pasa del {meiE26} al {meiE27}. En un sueldo de 30.000 € son {meiEj} más al mes a tu cargo.', href: BOE.lgss },
      { key: 'solidaridad', term: 'Sueldos altos: más cotización de solidaridad', text: 'La parte del sueldo que supera la base máxima paga entre el {sol27a} y el {sol27b}, frente al {sol26a} y el {sol26b} de 2026. El trabajador pone cerca de una sexta parte y la empresa el resto.', href: BOE.lgss },
      { key: 'igual', term: 'Lo que sigue igual', text: 'Mientras no se publique otra cosa: los tipos de cotización por contingencias comunes, desempleo y formación, la escala del IRPF, el IPREM ({iprem} al mes) y con él los topes del paro, y las reglas de la indemnización por despido.' },
    ],
  },
  table: {
    heading: ['Tu neto,', '2026 frente a 2027'],
    intro: 'El mismo sueldo bruto con las reglas de cada año, en 12 pagas, con contrato indefinido y sin hijos.',
    label: 'Sueldo neto al mes en 2026 y en 2027',
    cols: ['Bruto anual', 'Neto al mes en 2026', 'Neto al mes en 2027', 'Diferencia al mes', 'Diferencia al año'],
    smi: 'Salario mínimo de 2027',
    note: 'Por debajo de {dedFin} brutos se nota la deducción; por encima y hasta {baseMaxAnual}, la nómina baja unos céntimos, como mucho en torno a un euro al mes, por el MEI. Parte de lo que ganan los sueldos más bajos ya se recuperaba antes en la declaración de la renta: ahora llega cada mes. Es una estimación: la Agencia Tributaria aún no ha publicado su algoritmo de retenciones de 2027. Hemos restado la deducción antes de aplicar el límite del 43 %, que es el orden en que lo escribe el Reglamento; si Hacienda lo hiciera al revés, entre {otraDesde} y {otraHasta} el neto sería hasta {otraMax} al mes mayor.',
  },
  smi: {
    heading: ['Si cobras', 'el salario mínimo'],
    text: 'En 2026 el salario mínimo son {smiAnual26} al año: {smiNeto26} netos al mes en 14 pagas, con una retención del {smiTipo26}. En 2027 son {smiAnual27}: {smiNeto27} netos al mes y, con contrato indefinido, sin retención. Son {smiDif} más cada mes y {smiDifExtra} más en cada paga extra. De esa diferencia, {smiRet26} por paga eran retención que en 2026 se recupera al hacer la declaración.',
    link: 'Ver la nómina del salario mínimo',
  },
  freelance: {
    heading: ['Y si eres', 'autónomo'],
    source: 'Ver en el BOE',
    items: [
      { key: 'cuota', term: 'La cuota sube por el MEI', text: 'El MEI pasa del {meiA26} al {meiA27}, así que el tipo total sube del {tipoA26} al {tipoA27}. La tabla de tramos de 2027 no se ha publicado; mientras no haya otra, sigue la de 2026. Con ella, la cuota del tramo más bajo pasa de {cuotaMin26} a {cuotaMin27} al mes.', href: BOE.lgss },
      { key: 'dificil', term: 'Gastos de difícil justificación: vuelve el {dificil27}', text: 'En 2026 son el {dificil26} del rendimiento con un tope de {dificilTope26}, por una medida solo para ese año del Real Decreto-ley 43/2026. En 2027 vuelve la regla general: {dificil27} y {dificilTope27}.', href: BOE.autonomos },
      { key: 'modelo130', term: 'Pagos fraccionados: del 20 % al 19 %', text: 'El mismo decreto-ley baja el pago trimestral del modelo 130 del 20 % al 19 % del rendimiento desde 2027, si tu cifra de negocios del último ejercicio declarado fue inferior a 250.000 €. El decreto-ley, del que también depende el 10 % de 2026, está pendiente de convalidación en el Congreso: si no se convalida, decae.', href: BOE.autonomos },
    ],
  },
  pending: {
    heading: ['Lo que falta', 'por publicar'],
    items: [
      { term: 'Base máxima de cotización', text: 'Sube cada año lo que se revalorizan las pensiones más 1,2 puntos. Con la revalorización provisional del 3,5 % que ha anunciado el Gobierno, y que se confirma el 15 de diciembre, rondaría los 5.340 € al mes; falta que se publique en el BOE. Hasta entonces calculamos con la de 2026, {baseMax26} al mes. Solo afecta a los sueldos de más de {baseMaxAnual} al año, que cotizarán algo más de lo que mostramos.' },
      { term: 'Algoritmo de retenciones de la Agencia Tributaria', text: 'El de 2027 aún no está publicado. La deducción de los sueldos bajos ya está en el Reglamento del IRPF, y la aplicamos tal como está escrita.' },
      { term: 'Tabla de autónomos, tarifa plana y bases mínimas', text: 'Dependen de un decreto-ley o de la orden de cotización de 2027, que todavía no han salido.' },
    ],
    note: 'Actualizaremos esta página y las calculadoras en cuanto se publiquen.',
  },
  end: {
    text: Y({
      2026: 'Las calculadoras siguen con las reglas de 2026. En enero pasarán a las de 2027.',
      2027: 'Las calculadoras ya usan las reglas de 2027.',
    }),
    cta: 'Calcula tu sueldo neto',
    all: 'Tabla de sueldos netos',
    method: 'Cómo calculamos',
  },
  faqHeading: 'Preguntas frecuentes',
  faq: [
    ['¿Cuánto es el salario mínimo en 2027?', '{smi27} al mes en 14 pagas, o {smi27x12} si cobras en 12: {smiAnual27} al año a jornada completa. Son {smiSubeEur} más al mes que en 2026. Con contrato indefinido y sin hijos quedan {smiNeto27} netos al mes en 14 pagas.'],
    ['¿Me retendrán menos IRPF en 2027?', 'Si cobras menos de {dedFin} brutos al año, sí: la empresa resta de tu retención la deducción para sueldos bajos, que antes solo se aplicaba en la declaración de la renta. Con sueldos más altos la retención prácticamente no cambia.'],
    ['¿Cuándo lo notaré en la nómina?', 'Desde la nómina de enero de 2027. Lo aplica la empresa al calcular tu retención, sin que tengas que pedirlo.'],
    ['¿Tengo que hacer la declaración para cobrar la deducción?', 'Ya no hace falta esperar a la declaración para notarla, porque llega en la nómina. La declaración ajusta después la diferencia: por ejemplo, la deducción no se aplica si además del sueldo tienes otras rentas de más de 6.500 € al año.'],
    ['¿Sube la cuota de autónomos en 2027?', 'Sube el MEI, del {meiA26} al {meiA27}, así que con la misma base pagas algo más: en el tramo más bajo, de {cuotaMin26} a {cuotaMin27} al mes. La tabla de tramos de 2027 aún no se ha publicado.'],
  ],
  nav: 'Nómina 2027: qué cambia',
  skip: 'Saltar al contenido',
  crumbsLabel: 'Estás en',
};

const ca = {
  title: 'Nòmina 2027: SMI, IRPF i quant canvia el teu net',
  description: 'SMI 2027: {smi27} al mes. Deducció de fins a {ded} a la nòmina dels sous baixos i MEI al {mei27}. El que ha publicat el BOE i quant canvia el teu net.',
  crumbs: ['Sou net', 'Nòmina 2027'],
  h1: ['La teva nòmina', 'el 2027'],
  lead: 'El que ja ha publicat el BOE per al 2027 i quant canvia el net de cada sou. Revisat el {fecha}.',
  changes: {
    heading: ['El que canvia', 'l’1 de gener'],
    source: 'Mira-ho al BOE',
    items: [
      { key: 'smi', term: 'Salari mínim: {smi27} al mes', text: 'Puja de {smi26} a {smi27} al mes en 14 pagues: {smiAnual27} l’any, un {smiSube} més. Ho fixa el Reial decret 1013/2026.', href: BOE.smi },
      { key: 'deduccion', term: 'Sous baixos: la deducció arriba a la nòmina', text: 'Fins ara, qui cobrava poc recuperava part de l’IRPF en fer la declaració. Des del 2027 l’empresa ja ho resta de la retenció: fins a {ded} l’any amb sous de fins a {dedHasta}, i cada cop menys fins a desaparèixer als {dedFin}. Amb el salari mínim la retenció queda a zero (amb un contracte de menys d’un any continua el mínim del 2 %). Ho regula el Reial decret llei 38/2026, ja convalidat pel Congrés.', href: BOE.deduccion },
      { key: 'mei', term: 'MEI: del {mei26} al {mei27}', text: 'El Mecanisme d’Equitat Intergeneracional puja dues centèsimes per al treballador. L’empresa passa del {meiE26} al {meiE27}. En un sou de 30.000 € són {meiEj} més al mes a càrrec teu.', href: BOE.lgss },
      { key: 'solidaridad', term: 'Sous alts: més cotització de solidaritat', text: 'La part del sou que supera la base màxima paga entre l’{sol27a} i l’{sol27b}, enfront de l’{sol26a} i l’{sol26b} del 2026. El treballador en posa prop d’una sisena part i l’empresa la resta.', href: BOE.lgss },
      { key: 'igual', term: 'El que continua igual', text: 'Mentre no es publiqui cap canvi: els tipus de cotització per contingències comunes, atur i formació, l’escala de l’IRPF, l’IPREM ({iprem} al mes) i amb ell els límits de l’atur, i les regles de la indemnització per acomiadament.' },
    ],
  },
  table: {
    heading: ['El teu net,', '2026 enfront de 2027'],
    intro: 'El mateix sou brut amb les regles de cada any, en 12 pagues, amb contracte indefinit i sense fills.',
    label: 'Sou net al mes el 2026 i el 2027',
    cols: ['Brut anual', 'Net al mes el 2026', 'Net al mes el 2027', 'Diferència al mes', 'Diferència a l’any'],
    smi: 'Salari mínim del 2027',
    note: 'Per sota de {dedFin} bruts es nota la deducció; per sobre i fins a {baseMaxAnual}, la nòmina baixa uns cèntims, com a molt al voltant d’un euro al mes, pel MEI. Part del que guanyen els sous més baixos ja es recuperava abans a la declaració de la renda: ara arriba cada mes. És una estimació: l’Agència Tributària encara no ha publicat el seu algorisme de retencions del 2027. Hem restat la deducció abans d’aplicar el límit del 43 %, que és l’ordre en què ho escriu el Reglament; si Hisenda ho fes a l’inrevés, entre {otraDesde} i {otraHasta} el net seria fins a {otraMax} al mes més alt.',
  },
  smi: {
    heading: ['Si cobres', 'el salari mínim'],
    text: 'El 2026 el salari mínim són {smiAnual26} l’any: {smiNeto26} nets al mes en 14 pagues, amb una retenció del {smiTipo26}. El 2027 són {smiAnual27}: {smiNeto27} nets al mes i, amb contracte indefinit, sense retenció. Són {smiDif} més cada mes i {smiDifExtra} més a cada paga extra. D’aquesta diferència, {smiRet26} per paga eren retenció que el 2026 es recupera en fer la declaració.',
    link: 'Mira la nòmina del salari mínim',
  },
  freelance: {
    heading: ['I si ets', 'autònom'],
    source: 'Mira-ho al BOE',
    items: [
      { key: 'cuota', term: 'La quota puja pel MEI', text: 'El MEI passa del {meiA26} a l’{meiA27}, de manera que el tipus total puja del {tipoA26} al {tipoA27}. La taula de trams del 2027 no s’ha publicat; mentre no n’hi hagi cap altra, continua la del 2026. Amb aquesta, la quota del tram més baix passa de {cuotaMin26} a {cuotaMin27} al mes.', href: BOE.lgss },
      { key: 'dificil', term: 'Despeses de difícil justificació: torna el {dificil27}', text: 'El 2026 són el {dificil26} del rendiment amb un límit de {dificilTope26}, per una mesura només per a aquell any del Reial decret llei 43/2026. El 2027 torna la regla general: {dificil27} i {dificilTope27}.', href: BOE.autonomos },
      { key: 'modelo130', term: 'Pagaments fraccionats: del 20 % al 19 %', text: 'El mateix decret llei abaixa el pagament trimestral del model 130 del 20 % al 19 % del rendiment des del 2027, si la teva xifra de negocis de l’últim exercici declarat va ser inferior a 250.000 €. El decret llei, del qual també depèn el 10 % del 2026, està pendent de convalidació al Congrés: si no es convalida, decau.', href: BOE.autonomos },
    ],
  },
  pending: {
    heading: ['El que falta', 'per publicar'],
    items: [
      { term: 'Base màxima de cotització', text: 'Puja cada any el que es revaloritzen les pensions més 1,2 punts. Amb la revalorització provisional del 3,5 % que ha anunciat el Govern espanyol, i que es confirma el 15 de desembre, rondaria els 5.340 € al mes; falta que es publiqui al BOE. Fins aleshores calculem amb la del 2026, {baseMax26} al mes. Només afecta els sous de més de {baseMaxAnual} l’any, que cotitzaran una mica més del que mostrem.' },
      { term: 'Algorisme de retencions de l’Agència Tributària', text: 'El del 2027 encara no s’ha publicat. La deducció dels sous baixos ja és al Reglament de l’IRPF, i l’apliquem tal com està escrita.' },
      { term: 'Taula d’autònoms, tarifa plana i bases mínimes', text: 'Depenen d’un decret llei o de l’ordre de cotització del 2027, que encara no han sortit.' },
    ],
    note: 'Actualitzarem aquesta pàgina i les calculadores tan bon punt es publiquin.',
  },
  end: {
    text: Y({
      2026: 'Les calculadores continuen amb les regles del 2026. Al gener passaran a les del 2027.',
      2027: 'Les calculadores ja fan servir les regles del 2027.',
    }),
    cta: 'Calcula el teu sou net',
    all: 'Taula de sous nets',
    method: 'Com calculem',
  },
  faqHeading: 'Preguntes freqüents',
  faq: [
    ['Quant és el salari mínim el 2027?', '{smi27} al mes en 14 pagues, o {smi27x12} si cobres en 12: {smiAnual27} l’any a jornada completa. Són {smiSubeEur} més al mes que el 2026. Amb contracte indefinit i sense fills en queden {smiNeto27} nets al mes en 14 pagues.'],
    ['Em retindran menys IRPF el 2027?', 'Si cobres menys de {dedFin} bruts l’any, sí: l’empresa resta de la teva retenció la deducció per a sous baixos, que abans només s’aplicava a la declaració de la renda. Amb sous més alts la retenció pràcticament no canvia.'],
    ['Quan ho notaré a la nòmina?', 'Des de la nòmina del gener del 2027. Ho aplica l’empresa en calcular la teva retenció, sense que ho hagis de demanar.'],
    ['He de fer la declaració per cobrar la deducció?', 'Ja no cal esperar la declaració per notar-la, perquè arriba a la nòmina. La declaració ajusta després la diferència: per exemple, la deducció no s’aplica si a més del sou tens altres rendes de més de 6.500 € l’any.'],
    ['Puja la quota d’autònoms el 2027?', 'Puja el MEI, del {meiA26} a l’{meiA27}, de manera que amb la mateixa base pagues una mica més: al tram més baix, de {cuotaMin26} a {cuotaMin27} al mes. La taula de trams del 2027 encara no s’ha publicat.'],
  ],
  nav: 'Nòmina 2027: què canvia',
  skip: 'Salta al contingut',
  crumbsLabel: 'Ets a',
};

export const YEAR_TEXT = { es, ca };
