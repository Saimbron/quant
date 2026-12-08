// Texts of the pages per gross salary and of their index. Figures in {braces} are filled in by the page
// from salaryVars() and hubVars() in src/lib/salary.js. Kept out of i18n.js so the page script does not carry them.

import { Y, withYearText } from './yeartext.js';

const es = {
  skip: 'Saltar al contenido',
  crumbsLabel: 'Estás en',
  crumbs: ['Sueldo neto', 'Por bruto anual'],
  title: '{bruto} brutos en neto: cuánto es al mes en {year}',
  description: '{bruto} brutos al año son {neto14} netos al mes en 14 pagas, o {neto12} en 12, en {year}. Nómina línea a línea, con hijos y coste para la empresa.',
  h1: ['{bruto} brutos', 'en neto'],
  lead: 'Con {bruto} brutos al año cobras {neto14} netos al mes en 14 pagas, más dos extras de {extra}. En 12 pagas son {neto12} al mes. En todo el año, {netoAnual} limpios.',
  smi: 'Es el salario mínimo interprofesional de {year} a jornada completa.',
  bajoSMI: 'Queda por debajo del salario mínimo de {year} ({smiAnual} a jornada completa), así que corresponde a una jornada parcial.',
  basis: 'Contrato indefinido, sin hijos, con las cotizaciones y la retención de {year}.',
  open: 'Abrir en la calculadora',
  payslips: {
    heading: ['La nómina,', 'línea a línea'],
    cards: [
      { title: 'En 14 pagas', sub: 'Doce nóminas y dos pagas extra' },
      { title: 'En 12 pagas', sub: 'Las extras, repartidas cada mes' },
    ],
    rows: { bruto: 'Bruto de la paga', comunes: 'Contingencias comunes', desempleo: 'Desempleo', fp: 'Formación profesional', mei: 'MEI', solidaridad: 'Cotización de solidaridad', irpf: 'Retención de IRPF', neto: 'Neto al mes', extra: 'Paga extra', anual: 'Neto al año' },
    solidaridad: 'Tu sueldo supera la base máxima de cotización, {baseMax} al mes. Por encima de ella las cotizaciones ordinarias no suben, pero pagas la cotización de solidaridad: {solidaridadMes} al mes.',
  },
  split: {
    heading: ['Adónde va', 'tu sueldo'],
    labels: ['Para ti', 'IRPF', 'Seguridad Social'],
    text: 'Te quedas el {pctNeto} de tu bruto. Hacienda retiene {irpfAnual} al año y la Seguridad Social se queda {ssAnual}. Si te subieran 1.000 € brutos al año, te llegarían {sube1000} de ellos. A tu empresa le cuestas {coste}, sin contar el seguro de accidentes: tu bruto más su parte de la cotización. Puesto en días, trabajas {dias} de los 365 del año para pagar cotizaciones e IRPF.',
    textSinIRPF: Y({
      2026: 'Con este sueldo no hay retención de IRPF, porque no supera el mínimo a partir del cual la Agencia Tributaria obliga a retener.',
      2027: 'Con este sueldo no hay retención de IRPF: o no llega al mínimo a partir del cual la Agencia Tributaria obliga a retener, o la deducción para sueldos bajos, que desde 2027 se aplica en la nómina, la deja en cero.',
    }) + ' Solo pagas la Seguridad Social: {ssAnual} al año. Si te subieran 1.000 € brutos al año, te llegarían {sube1000} de ellos. A tu empresa le cuestas {coste}, sin contar el seguro de accidentes: tu bruto más su parte de la cotización. Puesto en días, trabajas {dias} de los 365 del año para pagar cotizaciones.',
  },
  situations: {
    heading: ['Según', 'tu situación'],
    intro: 'Con hijos cambia solo la retención de IRPF. Con contrato temporal sube además la cotización por desempleo, del {ssDesempleo} al {ssTemporal}. Así queda la nómina de 14 pagas.',
    cols: ['Situación', 'IRPF', 'Neto al mes', 'Diferencia al año'],
    rows: { base: 'Sin hijos', hijo1: 'Con un hijo', hijos2: 'Con dos hijos', menor3: 'Con dos hijos, uno menor de 3 años', monoparental: 'Familia monoparental con un hijo', temporal: 'Contrato temporal de menos de un año' },
    ref: 'referencia',
    same: 'igual',
    note: 'Los hijos se cuentan compartidos con el otro progenitor, salvo en la familia monoparental.',
  },
  neighbours: {
    heading: ['Un poco más,', 'un poco menos'],
    intro: 'Cómo cambia la nómina de 14 pagas con los sueldos más cercanos.',
    cols: ['Bruto anual', 'Neto al mes', 'IRPF', 'Neto al año', 'Diferencia al año'],
    current: 'Este sueldo',
  },
  cross: {
    heading: ['Con este', 'sueldo'],
    items: [
      { key: 'paro', term: 'Si te quedas en paro', text: 'Con tres años cotizados y sin hijos cobrarías {paro70} netos al mes los seis primeros meses y {paro60} los seis siguientes: {paroMeses} meses en total.', textTope: 'Con tres años cotizados y sin hijos cobrarías {paro70} netos al mes durante los {paroMeses} meses: con este sueldo la prestación llega al máximo legal.', link: 'Calcular mi paro' },
      { key: 'finiquito', term: 'Si te despiden', text: 'Aparte del finiquito, en un despido improcedente te corresponden 33 días de salario por año trabajado: con este sueldo, {indemAnio} por cada año en la empresa.', link: 'Calcular mi finiquito' },
      { key: 'comparar', term: 'Si te haces autónomo', text: 'Para quedarte el mismo neto tendrías que facturar {facturacion} al año, un {extraAuto} más que tu bruto, contando {gastosAuto} de gastos al mes.', link: 'Comparar nómina y facturas' },
    ],
  },
  foot: 'Es una estimación con {oficiales}. La retención de la nómina es igual en toda España, salvo País Vasco y Navarra; lo que pagas al final se ajusta en la declaración de la renta.',
  all: 'Ver todos los sueldos',
  method: 'Cómo calculamos',
  hub: {
    title: 'Tabla de sueldo neto {year}: de {min} a {max}',
    description: 'El sueldo neto al mes de {n} sueldos brutos, de {min} a {max}, con las cotizaciones y la retención de IRPF de {year}. En 12 y en 14 pagas.',
    h1: ['Sueldo neto', 'por bruto anual'],
    lead: 'El neto de {n} sueldos brutos con las cotizaciones y la retención de {year}, para un contrato indefinido y sin hijos. Entra en cualquiera para ver la nómina línea a línea, cómo cambia con hijos y lo que le cuestas a la empresa.',
    table: 'Sueldo neto al mes por cada sueldo bruto anual',
    cols: ['Bruto anual', 'Neto al mes (14 pagas)', 'Paga extra', 'Neto al mes (12 pagas)', 'IRPF', 'Neto al año'],
    smi: 'Salario mínimo',
    other: 'Si tu sueldo no está en la tabla, o tienes hijos u otro contrato, calcúlalo con tus datos.',
    cta: 'Calcular mi sueldo neto',
  },
  nav: 'Tabla de sueldos',
  homeLink: 'Ver la tabla completa, de {min} a {max}',
};

const ca = {
  skip: 'Salta al contingut',
  crumbsLabel: 'Ets a',
  crumbs: ['Sou net', 'Per brut anual'],
  title: '{bruto} bruts en net: quant és al mes el {year}',
  description: '{bruto} bruts a l’any són {neto14} nets al mes en 14 pagues, o {neto12} en 12, el {year}. Nòmina línia a línia, amb fills i cost per a l’empresa.',
  h1: ['{bruto} bruts', 'en net'],
  lead: 'Amb {bruto} bruts a l’any cobres {neto14} nets al mes en 14 pagues, més dues extres de {extra}. En 12 pagues són {neto12} al mes. En tot l’any, {netoAnual} nets.',
  smi: 'És el salari mínim interprofessional del {year} a jornada completa.',
  bajoSMI: 'Queda per sota del salari mínim del {year} ({smiAnual} a jornada completa), de manera que correspon a una jornada parcial.',
  basis: 'Contracte indefinit, sense fills, amb les cotitzacions i la retenció del {year}.',
  open: 'Obre-ho a la calculadora',
  payslips: {
    heading: ['La nòmina,', 'línia a línia'],
    cards: [
      { title: 'En 14 pagues', sub: 'Dotze nòmines i dues pagues extra' },
      { title: 'En 12 pagues', sub: 'Les extres, repartides cada mes' },
    ],
    rows: { bruto: 'Brut de la paga', comunes: 'Contingències comunes', desempleo: 'Atur', fp: 'Formació professional', mei: 'MEI', solidaridad: 'Cotització de solidaritat', irpf: 'Retenció d’IRPF', neto: 'Net al mes', extra: 'Paga extra', anual: 'Net a l’any' },
    solidaridad: 'El teu sou supera la base màxima de cotització, {baseMax} al mes. Per sobre d’aquesta xifra les cotitzacions ordinàries no pugen, però pagues la cotització de solidaritat: {solidaridadMes} al mes.',
  },
  split: {
    heading: ['On va', 'el teu sou'],
    labels: ['Per a tu', 'IRPF', 'Seguretat Social'],
    text: 'Et quedes el {pctNeto} del teu brut. Hisenda reté {irpfAnual} a l’any i la Seguretat Social es queda {ssAnual}. Si et pugessin 1.000 € bruts a l’any, te n’arribarien {sube1000}. A l’empresa li costes {coste}, sense comptar l’assegurança d’accidents: el teu brut més la seva part de la cotització. Posat en dies, treballes {dias} dels 365 de l’any per pagar cotitzacions i IRPF.',
    textSinIRPF: Y({
      2026: 'Amb aquest sou no hi ha retenció d’IRPF, perquè no supera el mínim a partir del qual l’Agència Tributària obliga a retenir.',
      2027: 'Amb aquest sou no hi ha retenció d’IRPF: o no arriba al mínim a partir del qual l’Agència Tributària obliga a retenir, o la deducció per a sous baixos, que des del 2027 s’aplica a la nòmina, la deixa a zero.',
    }) + ' Només pagues la Seguretat Social: {ssAnual} a l’any. Si et pugessin 1.000 € bruts a l’any, te n’arribarien {sube1000}. A l’empresa li costes {coste}, sense comptar l’assegurança d’accidents: el teu brut més la seva part de la cotització. Posat en dies, treballes {dias} dels 365 de l’any per pagar cotitzacions.',
  },
  situations: {
    heading: ['Segons', 'la teva situació'],
    intro: 'Amb fills només canvia la retenció d’IRPF. Amb contracte temporal també puja la cotització d’atur, de l’{ssDesempleo} a l’{ssTemporal}. Així queda la nòmina de 14 pagues.',
    cols: ['Situació', 'IRPF', 'Net al mes', 'Diferència a l’any'],
    rows: { base: 'Sense fills', hijo1: 'Amb un fill', hijos2: 'Amb dos fills', menor3: 'Amb dos fills, un de menor de 3 anys', monoparental: 'Família monoparental amb un fill', temporal: 'Contracte temporal de menys d’un any' },
    ref: 'referència',
    same: 'igual',
    note: 'Els fills es compten compartits amb l’altre progenitor, excepte en la família monoparental.',
  },
  neighbours: {
    heading: ['Una mica més,', 'una mica menys'],
    intro: 'Com canvia la nòmina de 14 pagues amb els sous més propers.',
    cols: ['Brut anual', 'Net al mes', 'IRPF', 'Net a l’any', 'Diferència a l’any'],
    current: 'Aquest sou',
  },
  cross: {
    heading: ['Amb aquest', 'sou'],
    items: [
      { key: 'paro', term: 'Si et quedes a l’atur', text: 'Amb tres anys cotitzats i sense fills cobraries {paro70} nets al mes els sis primers mesos i {paro60} els sis següents: {paroMeses} mesos en total.', textTope: 'Amb tres anys cotitzats i sense fills cobraries {paro70} nets al mes durant els {paroMeses} mesos: amb aquest sou la prestació arriba al màxim legal.', link: 'Calcula el meu atur' },
      { key: 'finiquito', term: 'Si t’acomiaden', text: 'A banda de la quitança, en un acomiadament improcedent et corresponen 33 dies de salari per any treballat: amb aquest sou, {indemAnio} per cada any a l’empresa.', link: 'Calcula la meva quitança' },
      { key: 'comparar', term: 'Si et fas autònom', text: 'Per quedar-te el mateix net hauries de facturar {facturacion} a l’any, un {extraAuto} més que el teu brut, comptant {gastosAuto} de despeses al mes.', link: 'Compara nòmina i factures' },
    ],
  },
  foot: 'És una estimació amb {oficiales}. La retenció de la nòmina és igual a tot Espanya, excepte al País Basc i a Navarra; el que pagues al final es regularitza a la declaració de la renda.',
  all: 'Mira tots els sous',
  method: 'Com calculem',
  hub: {
    title: 'Taula de sou net {year}: de {min} a {max}',
    description: 'El sou net al mes de {n} sous bruts, de {min} a {max}, amb les cotitzacions i la retenció d’IRPF del {year}. En 12 i en 14 pagues.',
    h1: ['Sou net', 'per brut anual'],
    lead: 'El net de {n} sous bruts amb les cotitzacions i la retenció del {year}, per a un contracte indefinit i sense fills. Entra a qualsevol per veure la nòmina línia a línia, com canvia amb fills i el que costes a l’empresa.',
    table: 'Sou net al mes per cada sou brut anual',
    cols: ['Brut anual', 'Net al mes (14 pagues)', 'Paga extra', 'Net al mes (12 pagues)', 'IRPF', 'Net a l’any'],
    smi: 'Salari mínim',
    other: 'Si el teu sou no és a la taula, o tens fills o un altre contracte, calcula’l amb les teves dades.',
    cta: 'Calcula el meu sou net',
  },
  nav: 'Taula de sous',
  homeLink: 'Mira la taula completa, de {min} a {max}',
};

export const SALARY_TEXT = { es: withYearText(es, 'es'), ca: withYearText(ca, 'ca') };
