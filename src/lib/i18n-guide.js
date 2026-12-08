// Texts of the explanatory sections (worked examples, vocabulary) and the questions added with them.
// Figures in {braces} are filled in from src/lib/guide.js, which works them out with the calculators.
// Figures written out here were checked against the BOE, the AEAT, the Seguridad Social and the SEPE
// on 1 December 2026 and must be reviewed with the yearly update.

import { Y, withYearText } from './yeartext.js';

const es = {
  use: 'Usar este caso',
  sueldo: {
    guide: {
      heading: ['Tres nóminas', 'resueltas'],
      intro: 'Tres sueldos pasados por la calculadora con las cifras de {year}. Carga cualquiera y cámbiale los datos para acercarlo al tuyo.',
      rows: ['Bruto de la paga', 'Seguridad Social', 'Retención de IRPF', 'Neto al mes', 'Paga extra', 'Neto al año'],
      cases: [
        { title: '{bruto} en 14 pagas', sub: 'Contrato indefinido, sin hijos', text: 'Cada paga son {brutoPaga} brutos. La Seguridad Social se queda {ss} y Hacienda retiene el {tipoIRPF}, que son {irpf}. Te llegan {neto} al mes y {extra} en cada paga extra, que no lleva descuento de Seguridad Social porque ya va repartido en las doce nóminas. En todo el año, {netoAnual}: el {pctNeto} de tu bruto.' },
        { title: '{bruto} con dos hijos', sub: '14 pagas, hijos compartidos con el otro progenitor', text: 'Los hijos no cambian la Seguridad Social, pero sí la retención: baja del {tipoSinHijos} al {tipoIRPF}. Son {difMes} más en cada paga y {difAnual} más al año que con el mismo sueldo sin hijos.' },
        { title: '{bruto} en 12 pagas', sub: 'Pagas extra prorrateadas, sin hijos', text: 'Sin pagas extra, las doce nóminas son iguales: {neto}. Con el mismo sueldo en 14 pagas cobrarías {neto14} al mes y dos extras de {extra14}. Al año es lo mismo: {netoAnual}.' },
      ],
      terms: {
        heading: ['Tu nómina,', 'línea a línea'],
        items: [
          ['Total devengado', 'Tu sueldo bruto del mes, antes de cualquier descuento: salario base, complementos y horas extra. Si cobras en 12 pagas, incluye la parte de las extras.'],
          ['Base de cotización', 'La cifra sobre la que se calculan las cotizaciones: tu bruto anual entre 12, con las pagas extra repartidas. En {year} no puede pasar de {baseMax} al mes.'],
          ['Contingencias comunes', 'El {pctComunes} de la base. Paga las bajas por enfermedad común, la jubilación, la incapacidad permanente, las pensiones de viudedad y orfandad y el permiso por nacimiento y cuidado de menor.'],
          ['Desempleo', 'El {pctDesempleo} con contrato indefinido y el {pctDesempleoTemp} con contrato temporal. Con esta cotización generas el derecho al paro.'],
          ['Formación profesional', 'Un {pctFp} que financia la formación de los trabajadores.'],
          ['MEI', 'El Mecanismo de Equidad Intergeneracional: un {pctMei} a tu cargo, y otro {meiEmpresa} que pone tu empresa, para el Fondo de Reserva de las pensiones. Entre los dos sube una décima al año hasta 2029.'],
          ['Cotización de solidaridad', 'Solo si tu sueldo supera la base máxima. Desde 2025 se paga un pequeño porcentaje de lo que pasa del tope; a tu cargo, entre el {solMin} y el {solMax}.'],
          ['Retención de IRPF', 'Un adelanto del impuesto sobre la renta. Tu empresa calcula el porcentaje, lo descuenta de cada paga y lo ingresa en Hacienda. En la declaración se hace la cuenta final: si te retuvieron de más, te lo devuelven.'],
          ['Líquido a percibir', 'Lo que llega a tu cuenta: el total devengado menos las cotizaciones y la retención.'],
        ],
      },
    },
    faq: [
      ['¿Cuánto es el salario mínimo en {year} y cuánto queda neto?', 'El SMI de {year} es de {smiMes} al mes en 14 pagas, {smiAnual} al año. Con contrato indefinido y sin hijos quedan {smiNeto} netos al mes y {smiExtra} en cada paga extra. ' + Y({
        2026: 'La nómina lleva una retención del {smiTipo}, que recuperas si presentas la declaración de la renta, con la deducción para sueldos bajos, de hasta {dedImporte}.',
        2027: 'Desde 2027 esa nómina no lleva retención de IRPF: la deducción para sueldos bajos, de hasta {dedImporte}, se aplica ya en la nómina y no hay que esperar a la declaración de la renta.',
      })],
      ['¿Cuánto sube mi neto si me suben 1.000 € brutos?', 'Menos de 1.000 €. Con 30.000 € brutos, pasar a 31.000 € te deja {sube1000} más al año, unos {sube1000Mes} en cada nómina: el resto se va en cotizaciones y en una retención algo más alta. Prueba con tu sueldo.'],
      ['¿Por qué mi nómina no coincide con el cálculo?', 'Lo más habitual: tu empresa recalculó la retención porque tu sueldo cambió durante el año, cobras algo en especie (seguro médico, coche de empresa), tu contrato dura menos de un año y te aplican el mínimo del 2 %, o los datos familiares que diste a la empresa en el modelo 145 no son los que has puesto aquí. Compara el porcentaje de IRPF de tu nómina con el de la calculadora.'],
      ['¿Puedo pedir que me retengan más IRPF?', 'Sí. Pídeselo por escrito a tu empresa al menos cinco días antes de que prepare la nómina: aplicará el porcentaje que le digas como mínimo hasta final de año, y en los siguientes mientras no pidas otra cosa. Sirve si tienes dos pagadores u otros ingresos y no quieres que la declaración te salga a pagar.'],
      ['¿Tengo que hacer la declaración de la renta?', 'Si solo tienes tu sueldo, no estás obligado hasta 22.000 € al año de un único pagador. Con dos o más pagadores el límite baja a 15.876 € cuando el segundo y los siguientes suman más de 1.500 €. Aunque no estés obligado, te conviene presentarla si te sale a devolver.'],
    ],
  },
  finiquito: {
    guide: {
      heading: ['Tres finiquitos', 'resueltos'],
      intro: 'Una baja voluntaria, un despido objetivo y un despido improcedente con antigüedad anterior a 2012, con las reglas de {year}.',
      rows: ['Antigüedad', 'Salario del último mes', 'Vacaciones', 'Pagas extra', 'Indemnización', 'Total bruto'],
      cases: [
        { title: 'Baja voluntaria', sub: '{bruto} brutos en 14 pagas', text: 'Te vas tú, así que no hay indemnización, pero el finiquito lo cobras igual. Te deben {salario} por los {diasMes} días trabajados del mes, {vacaciones} por {vacDias} de vacaciones sin disfrutar y {pagas} por la parte ya generada de las pagas extra.' },
        { title: 'Despido objetivo', sub: '{bruto} brutos en 12 pagas', text: 'Con las pagas prorrateadas, la liquidación es solo el mes y las vacaciones: {liquidacion}. La indemnización son 20 días por año trabajado; con {antiguedad} salen {diasIndem} de salario, {indemnizacion}.' },
        { title: 'Despido improcedente', sub: '{bruto} brutos, en la empresa desde 2008', text: 'El tiempo anterior al 12 de febrero de 2012 cuenta a 45 días por año y el posterior a 33. Sumados son {diasIndem} de salario: {indemnizacion}. Con la liquidación, {total} brutos.' },
      ],
      terms: {
        heading: ['Las palabras', 'del finiquito'],
        items: [
          ['Salario pendiente', 'Los días trabajados del último mes que todavía no has cobrado.'],
          ['Vacaciones no disfrutadas', 'Los días generados este año que no has disfrutado. Se pagan, cotizan a la Seguridad Social y retrasan el paro: el derecho empieza cuando terminan esos días.'],
          ['Pagas extra', 'La parte ya generada de las pagas de verano y Navidad. Si las cobras prorrateadas cada mes, no queda nada pendiente.'],
          ['Salario diario', 'Tu bruto anual, con las pagas extra, dividido entre 365. Es la medida de la indemnización: tantos días de salario por año trabajado.'],
          ['Mensualidad', 'Treinta días de salario. Los topes de la indemnización se cuentan así: 24 mensualidades son 720 días.'],
          ['Preaviso', 'Si te vas tú, debes avisar con la antelación que marque tu convenio; lo habitual son 15 días. En el despido objetivo es la empresa la que avisa con 15 días, o te los paga.'],
          ['Salarios de tramitación', 'Lo que habrías cobrado desde el despido hasta la sentencia. Se pagan si el despido es nulo, o si es improcedente y la empresa elige readmitirte en vez de indemnizarte.'],
        ],
      },
    },
    faq: [
      ['¿Qué diferencia hay entre despido objetivo, improcedente y nulo?', 'El objetivo lo justifica la empresa con una causa prevista en la ley, como las económicas u organizativas: 20 días por año, con un máximo de 12 mensualidades, que debe poner a tu disposición al entregarte la carta. El improcedente es el que no tiene causa suficiente: 33 días por año, salvo que la empresa prefiera readmitirte. El nulo vulnera derechos fundamentales o protecciones como la del embarazo: la empresa tiene que readmitirte y pagarte los salarios que dejaste de cobrar.'],
      ['¿La indemnización siempre está libre de IRPF?', 'No siempre. Está exenta la cantidad que marca el Estatuto de los Trabajadores, hasta 180.000 €. En el despido improcedente, la exención exige que la improcedencia se reconozca en el acto de conciliación o en una sentencia. Lo que la empresa pague por encima del mínimo legal tributa, y la indemnización por fin de contrato temporal no está exenta.'],
      ['¿Cuándo empieza el paro si me pagan vacaciones?', 'Cuando terminan esos días. Si en el finiquito te pagan diez días de vacaciones, el derecho al paro nace al acabar ese periodo, y los 15 días hábiles para pedirlo se cuentan desde entonces. Ese tiempo cuenta como cotizado.'],
      ['¿Qué pasa si la empresa se retrasa en pagar?', 'El salario que te deben genera un interés por mora del 10 % de lo adeudado, y tienes un año para reclamarlo.'],
    ],
  },
  paro: {
    guide: {
      heading: ['Tres prestaciones', 'resueltas'],
      intro: 'Tres casos con las cuantías y los topes de {year}, para un trabajo a jornada completa.',
      rows: ['Base reguladora', 'Duración', 'Neto al mes (70 %)', 'Neto al mes (60 %)', 'Total'],
      cases: [
        { title: '{bruto} y un año cotizado', sub: 'Sin hijos a cargo', text: 'Con 12 meses cotizados te corresponden {duracion} de paro, todos al 70 % de la base: {setenta} brutos, {neto70} después de tu cotización. En total, {total}.' },
        { title: '{bruto} y 30 meses cotizados', sub: 'Con un hijo a cargo', text: 'Son {duracion} de paro. Los seis primeros cobras el 70 % de la base, {neto70} netos al mes; desde el séptimo, el 60 %: {neto60}. En total, {total}.' },
        { title: '{bruto} y seis años cotizados', sub: 'Con dos hijos a cargo', text: 'El 70 % de tu base serían {setenta}, pero con dos hijos o más el máximo es {max} al mes. Cobras ese tope menos tu cotización, {neto70}, durante los {duracion}: {total} en total.' },
      ],
      terms: {
        heading: ['Las palabras', 'del paro'],
        items: [
          ['Prestación contributiva', 'El paro propiamente dicho. Lo cobras por haber cotizado al menos 360 días en los últimos seis años, y su importe depende de tu sueldo.'],
          ['Base reguladora', 'La media de tus bases de cotización por desempleo de los últimos 180 días. De ella salen el 70 % y el 60 % que cobras.'],
          ['Situación legal de desempleo', 'Haber perdido el trabajo sin quererlo: despido, fin de contrato o ERE. La baja voluntaria no da derecho a paro.'],
          ['IPREM', 'El indicador con el que se fijan los máximos y los mínimos: {iprem} al mes en {year}.'],
          ['Subsidio', 'Una ayuda de cuantía fija para quien agota el paro o no llega a los 360 días cotizados y cumple los requisitos de rentas. Son {sub95} al mes los seis primeros meses, {sub90} los seis siguientes y {sub80} después.'],
          ['Pago único', 'Cobrar de una vez el paro que te queda para empezar como autónomo. Puedes pedir hasta el 100 % para la inversión inicial o para pagar tus cuotas, si te quedan al menos tres mensualidades.'],
          ['Complemento de apoyo al empleo', 'Si tu prestación se reconoció por más de 12 meses, pasados los nueve primeros puedes pedir este complemento, que permite cobrar una parte del paro junto a un sueldo, con las condiciones que fija el SEPE.'],
        ],
      },
    },
    faq: [
      ['¿Qué día se cobra el paro?', 'El SEPE paga por meses vencidos, entre el día 10 y el 15 del mes siguiente. Cada mensualidad es de 30 días, tenga el mes los días que tenga.'],
      ['¿Puedo trabajar a tiempo parcial y seguir cobrando el paro?', 'Sí, si lo solicitas: el SEPE descuenta de la prestación la parte proporcional a las horas que trabajas. Además, en las prestaciones nacidas desde abril de 2025 y reconocidas por más de 12 meses, pasados los nueve primeros puedes pedir el complemento de apoyo al empleo, que permite cobrar una parte del paro junto a un sueldo, a jornada completa o parcial, con las condiciones que fija el SEPE.'],
      ['¿Puedo cobrar el paro de una vez para hacerme autónomo?', 'Sí, con el pago único. Puedes pedir hasta el 100 % de lo que te queda para la inversión de inicio, para pagar tus cuotas de autónomo o para las dos cosas. Tienen que quedarte al menos tres mensualidades, no puedes haberlo cobrado en los cuatro años anteriores y hay que pedirlo antes de empezar la actividad.'],
      ['¿Cotizo para la jubilación mientras cobro el paro?', 'Sí. El SEPE ingresa tus cotizaciones durante toda la prestación contributiva y te descuenta solo tu parte, el {pctParo}. Ese tiempo cuenta para tu pensión.'],
      ['¿Tengo que hacer la declaración de la renta por cobrar el paro?', 'No por el hecho de cobrarlo: la obligación que se impuso a todos los perceptores se suprimió en 2026. Solo tienes que presentarla si te obligan las reglas generales, por ejemplo si has tenido dos pagadores, tu empresa y el SEPE, el segundo te ha pagado más de 1.500 € y entre los dos has ganado más de 15.876 € en el año.'],
    ],
  },
  hora: {
    guide: {
      heading: ['Tres tarifas', 'resueltas'],
      intro: 'Tres objetivos de ingresos convertidos en precio por hora, con la cuota de autónomos y el IRPF de {year}.',
      rows: ['Facturación al año', 'Horas facturables', 'Cuota de autónomos', 'IRPF estimado', 'Precio por hora', 'Precio por día'],
      cases: [
        { title: '{netoMes} netos al mes', sub: '{horasSemana} horas facturables a la semana', text: 'Con {gastosMes} de gastos al mes y {semanasLibres} semanas libres al año, necesitas facturar {facturacion}. Repartidos entre {horas} horas facturables, son {hora} la hora.' },
        { title: '{netoMes} netos al mes', sub: '{horasSemana} horas a la semana y {gastosMes} de gastos', text: 'La cuenta sube a {facturacion}: {cuota} de cuota de autónomos y {irpf} de IRPF al año. Son {hora} la hora, o {dia} por día de trabajo.' },
        { title: '{netoMes} netos al mes', sub: '{semanasLibres} semanas libres al año', text: 'Para ese neto hay que facturar {facturacion}. De todo lo que cobras, el {pctNeto} acaba siendo tuyo; el resto son gastos, cuota e impuestos.' },
      ],
      terms: {
        heading: ['Lo que entra', 'en tu tarifa'],
        items: [
          ['Horas facturables', 'Las horas que un cliente te paga. No cuentan las de buscar clientes, hacer presupuestos, facturar o formarte.'],
          ['Semanas libres', 'Vacaciones, festivos y días de baja. Son semanas en las que no facturas pero sigues pagando cuota y gastos: con seis libres, el año tiene 46 de trabajo.'],
          ['Gastos del negocio', 'Lo que pagas para poder trabajar: programas, equipo, gestoría, seguro, coworking, formación. Si los olvidas, salen de tu bolsillo.'],
          ['Cuota de autónomos', 'Depende de lo que ganas, no de las horas que trabajas. La calculadora busca el tramo que te toca con la facturación que necesitas.'],
          ['IRPF', 'El impuesto sobre tu beneficio. Aquí se estima con la escala general y el mínimo personal, sin deducciones.'],
          ['Precio por día', 'Tu precio por hora multiplicado por las horas facturables de un día: las de la semana entre cinco.'],
        ],
      },
    },
    faq: [
      ['¿Qué gastos tengo que incluir?', 'Todos los que pagas para trabajar: programas y suscripciones, ordenador y equipo, gestoría, seguro de responsabilidad civil, coworking, teléfono y formación. Súmalos al mes; lo que pagas una vez al año, divídelo entre doce.'],
      ['¿Cobro por hora o por proyecto?', 'El precio por hora es tu referencia interna. Para un proyecto, estima las horas, añade un margen para imprevistos y multiplica. Así el cliente ve un precio cerrado y tú sabes que cubre tus costes.'],
      ['¿Cada cuánto debo revisar mi tarifa?', 'Al menos una vez al año, cuando cambian las cuotas de autónomos y tus gastos, y siempre que cambie tu tramo de ingresos. Cuando se acabe tu tarifa plana, recalcula: la cuota pasa de {tarifaPlana} al mes a la de tu tramo.'],
    ],
  },
  autonomos: {
    guide: {
      heading: ['Tres cuotas', 'resueltas'],
      intro: 'Un primer año con tarifa plana y dos casos por tramos, con la tabla y el tipo de {year}.',
      rows: ['Rendimiento computable', 'Tramo', 'Base de cotización', 'Cuota al mes', 'Cuota al año'],
      cases: [
        { title: 'Primer año con tarifa plana', sub: '{ingresos} de ingresos y {gastos} de gastos al mes', text: 'Durante los doce primeros meses pagas {cuota} al mes, ganes lo que ganes. Sin tarifa plana, con estos ingresos estarías en el tramo {tramoN} y pagarías {cuotaTabla}: te ahorras {ahorro} en el año.' },
        { title: '{ingresos} de ingresos al mes', sub: '{gastos} de gastos, sin tarifa plana', text: 'Ingresos menos gastos dan {rendimiento}; quitando el 7 % de gastos genéricos, {computable}. Eso es el tramo {tramoN}: base mínima de {base} y {cuota} al mes, {anual} al año.' },
        { title: '{ingresos} de ingresos al mes', sub: '{gastos} de gastos, sin tarifa plana', text: 'Con {computable} de rendimiento computable estás en el tramo {tramoN}. La cuota mínima es de {cuota} al mes: el {pctSobreRend} de lo que te queda después de gastos.' },
      ],
      terms: {
        heading: ['Las palabras', 'de la cuota'],
        items: [
          ['Rendimiento neto', 'Tus ingresos menos los gastos deducibles de la actividad. Es lo que ganas de verdad, antes de la cuota y del IRPF.'],
          ['Gastos genéricos', 'Un 7 % que la Seguridad Social resta del rendimiento antes de mirar tu tramo, sin que tengas que justificarlo. Si eres societario, un 3 %.'],
          ['Tramo', 'Cada uno de los 15 escalones de la tabla. Tu rendimiento computable decide en cuál estás y, con él, tu base mínima.'],
          ['Base de cotización', 'La cifra sobre la que pagas. Dentro de tu tramo puedes elegir cualquiera entre la mínima y la máxima: con una base más alta pagas más cuota y también cobras más de baja o de jubilación.'],
          ['Tipo de cotización', 'El {tipoAutonomos} de la base: 28,3 % de contingencias comunes, 1,3 % de contingencias profesionales, 0,9 % de cese de actividad, 0,1 % de formación y {meiAutonomoCorto} de MEI.'],
          ['Regularización', 'Cada año la Seguridad Social compara lo que cotizaste con lo que ganaste según Hacienda. Si te quedaste corto, te reclama la diferencia; si pagaste de más, te la devuelve.'],
          ['Cese de actividad', 'El paro de los autónomos. Si cumples los requisitos, cobras el 70 % de tu base.'],
        ],
      },
    },
    faq: [
      ['¿Qué día se paga la cuota de autónomos?', 'El último día hábil de cada mes. El pago es por domiciliación bancaria, que es obligatoria.'],
      ['¿La cuota de autónomos desgrava?', 'Sí. Es un gasto deducible de tu actividad: reduce el beneficio sobre el que pagas IRPF.'],
      ['¿Cobro algo si me pongo enfermo?', 'Sí, a partir del cuarto día de baja por enfermedad común: el 60 % de tu base de cotización hasta el día 20 y el 75 % desde el 21. Por eso importa la base que eliges.'],
      ['¿Y si además trabajo por cuenta ajena?', 'Es la pluriactividad: cotizas en los dos regímenes. Si las cotizaciones por contingencias comunes de los dos suman más de {pluriLimite}, la Seguridad Social te devuelve de oficio la mitad del exceso, con el tope de la mitad de lo que pagaste como autónomo por ese concepto.'],
      ['¿Cuánto sube la cuota cuando se acaba la tarifa plana?', 'Pasas a pagar la de tu tramo. Con 2.500 € de ingresos y 400 € de gastos al mes, de {tarifaPlana} a {cuotaEjemplo}: {ahorroPlana} más al año. Conviene tenerlo previsto desde el primer día.'],
    ],
  },
  factura: {
    guide: {
      heading: ['Tres facturas', 'resueltas'],
      intro: 'La misma base con dos retenciones distintas y una factura calculada al revés, desde lo que quieres cobrar.',
      rows: ['Base imponible', 'IVA', 'Retención de IRPF', 'Total a cobrar', 'Lo tuyo'],
      cases: [
        { title: 'Profesional que factura a una empresa', sub: 'IVA del 21 % y retención del 15 %', text: 'Sobre {base} de base sumas {iva} de IVA y restas {irpf} de retención: tu cliente te paga {total}. El IVA no es tuyo, lo ingresas en Hacienda. Lo tuyo son {tuyo}, y la retención ya es IRPF pagado.' },
        { title: 'Los primeros años de actividad', sub: 'IVA del 21 % y retención reducida del 7 %', text: 'Con la retención del 7 % cobras {total} en vez de {total15}: {difRetencion} más por factura. No pagas menos impuesto, lo adelantas más despacio, y la diferencia aparece en la declaración de la renta.' },
        { title: 'Quieres cobrar {total} exactos', sub: 'Calculada desde el total', text: 'Para que te lleguen {total}, la base tiene que ser {base}: el total dividido entre 1,06. A esa base se le suman {iva} de IVA y se le restan {irpf} de retención.' },
      ],
      terms: {
        heading: ['Las partes', 'de una factura'],
        items: [
          ['Base imponible', 'El precio de tu trabajo sin impuestos. Sobre ella se calculan el IVA y la retención.'],
          ['IVA repercutido', 'El IVA que cobras a tu cliente. No es un ingreso: lo guardas y lo ingresas cada trimestre, después de restar el IVA de tus compras.'],
          ['Retención', 'La parte que tu cliente paga a Hacienda en tu nombre: el 15 %, o el 7 % el año en que empiezas y los dos siguientes si el año anterior no tenías actividad y se lo comunicas.'],
          ['Datos obligatorios', 'Número y serie, fecha, nombre, NIF y domicilio de quien la emite y de quien la recibe, descripción del servicio, base, tipo de IVA y cuota por separado.'],
          ['Modelo 303', 'La declaración trimestral del IVA: el que has cobrado menos el que has pagado.'],
          ['Modelo 130', 'El pago a cuenta trimestral del IRPF: el 20 % de tu beneficio acumulado del año. No lo presentas si el año anterior al menos el 70 % de tus ingresos llevaba retención.'],
          ['Inversión del sujeto pasivo', 'La mención que lleva la factura cuando el IVA lo declara tu cliente y no tú, como al prestar servicios a una empresa de otro país de la Unión Europea.'],
        ],
      },
    },
    faq: [
      ['¿Qué datos tiene que llevar una factura?', 'Número y serie, fecha de expedición, tu nombre, NIF y domicilio y los de tu cliente, la descripción del servicio con su precio sin impuestos, el tipo de IVA y la cuota por separado. Si la operación fue en otra fecha, también esa fecha; y si está exenta o lleva inversión del sujeto pasivo, la mención correspondiente.'],
      ['¿Cómo facturo a una empresa de otro país de la Unión Europea?', 'Sin IVA español. Los servicios a un empresario de otro Estado miembro tributan en su país, así que la factura lleva la mención «inversión del sujeto pasivo». Tienes que estar dado de alta en el registro de operadores intracomunitarios (ROI) y declarar la operación en el modelo 349.'],
      ['¿Desde cuándo es obligatorio VeriFactu?', 'Los programas de facturación tienen que estar adaptados antes del 6 de octubre de 2028, la misma fecha para empresas y autónomos. La fijó en noviembre de 2026 el Real Decreto-ley 43/2026, que retrasó los plazos anteriores y que el Congreso todavía tiene que convalidar.'],
      ['¿En cuánto tiempo me tienen que pagar una factura?', 'Si tu cliente es una empresa u otro autónomo, en 30 días naturales desde que recibe el servicio. Se puede pactar un plazo mayor, pero nunca de más de 60 días.'],
      ['¿Tengo que presentar el modelo 130?', 'Sí, cada trimestre, salvo que el año anterior al menos el 70 % de tus ingresos profesionales llevara retención. Pagas el 20 % de tu beneficio acumulado en el año, menos las retenciones que ya te han practicado y lo que ingresaste en los trimestres anteriores.'],
    ],
  },
  comparar: {
    guide: {
      heading: ['Tres sueldos', 'comparados'],
      intro: 'Lo que tendrías que facturar como autónomo para quedarte el mismo neto que con tres sueldos distintos, con las reglas de {year}.',
      rows: ['Neto en nómina', 'Coste para la empresa', 'Cuota de autónomos', 'IRPF estimado', 'Facturar al año', 'Sobre tu bruto'],
      cases: [
        { title: '{bruto} de sueldo bruto', sub: '{gastos} de gastos al año como autónomo', text: 'En nómina te quedan {neto} al año. Para lo mismo como autónomo tendrías que facturar {facturacion}: {cuota} de cuota, {irpf} de IRPF y {gastos} de gastos. Un {extra} más que tu bruto.' },
        { title: '{bruto} de sueldo bruto', sub: '{gastos} de gastos al año como autónomo', text: 'A tu empresa le cuestas {coste} al año. Como autónomo necesitarías facturar {facturacion}, {mes} al mes, para quedarte los mismos {neto}.' },
        { title: '{bruto} de sueldo bruto', sub: '{gastos} de gastos al año como autónomo', text: 'Cuanto más alto es el sueldo, menos pesa la cuota, que es casi un coste fijo. Aquí bastaría con facturar {facturacion}, un {extra} más que tu bruto.' },
      ],
      terms: {
        heading: ['Lo que cambia', 'al hacerte autónomo'],
        items: [
          ['Cotización', 'En nómina pagas el {pctSS} de tu base y tu empresa otro {ssEmpresa}. Como autónomo pagas tú la cuota entera, según tu tramo de ingresos.'],
          ['Vacaciones y festivos', 'El asalariado los cobra. El autónomo, si no trabaja, no factura: su tarifa tiene que cubrir también esas semanas.'],
          ['Paro', 'El asalariado tiene prestación por desempleo. El autónomo tiene el cese de actividad: el 70 % de su base, si cumple los requisitos.'],
          ['Bajas', 'Los dos cobran desde el cuarto día de una enfermedad común, pero el autónomo sobre la base que ha elegido, que suele ser más baja que un sueldo.'],
          ['Gastos', 'Programas, equipo, gestoría o seguros: en nómina los paga la empresa; como autónomo, tú. A cambio, puedes deducirlos.'],
          ['Autónomo dependiente (TRADE)', 'El que recibe de un solo cliente al menos el 75 % de sus ingresos. Sigue pagando su cuota, pero tiene derecho a 18 días hábiles de descanso al año.'],
          ['Falso autónomo', 'Quien factura pero trabaja como un empleado: con el horario, los medios y las órdenes de una empresa. La relación es laboral aunque el contrato diga otra cosa, y se puede reclamar.'],
        ],
      },
    },
    faq: [
      ['¿Puedo ser asalariado y autónomo a la vez?', 'Sí, se llama pluriactividad. Cotizas en los dos regímenes y, si las cotizaciones por contingencias comunes de los dos suman más de {pluriLimite}, la Seguridad Social te devuelve de oficio la mitad del exceso.'],
      ['¿Cuánto cambia la cuenta con la tarifa plana?', 'Bastante el primer año. Con 30.000 € brutos, para igualar tu neto tendrías que facturar {factPlana} con tarifa plana y {factNormal} sin ella: {difPlana} de diferencia. Si piensas en más de un año, haz la cuenta con la cuota normal.'],
      ['¿Qué es un autónomo dependiente o TRADE?', 'Un autónomo que recibe de un solo cliente al menos el 75 % de sus ingresos. La ley le reconoce 18 días hábiles de interrupción al año, pero sigue pagando su propia cuota y no tiene las vacaciones pagadas ni el paro de un asalariado.'],
    ],
  },
};

const ca = {
  use: 'Fes servir aquest cas',
  sueldo: {
    guide: {
      heading: ['Tres nòmines', 'resoltes'],
      intro: 'Tres sous passats per la calculadora amb les xifres del {year}. Carrega’n qualsevol i canvia-li les dades per acostar-lo al teu.',
      rows: ['Brut de la paga', 'Seguretat Social', 'Retenció d’IRPF', 'Net al mes', 'Paga extra', 'Net a l’any'],
      cases: [
        { title: '{bruto} en 14 pagues', sub: 'Contracte indefinit, sense fills', text: 'Cada paga són {brutoPaga} bruts. La Seguretat Social es queda {ss} i Hisenda reté el {tipoIRPF}, que són {irpf}. T’arriben {neto} al mes i {extra} a cada paga extra, que no porta descompte de Seguretat Social perquè ja va repartit en les dotze nòmines. En tot l’any, {netoAnual}: el {pctNeto} del teu brut.' },
        { title: '{bruto} amb dos fills', sub: '14 pagues, fills compartits amb l’altre progenitor', text: 'Els fills no canvien la Seguretat Social, però sí la retenció: baixa del {tipoSinHijos} al {tipoIRPF}. Són {difMes} més a cada paga i {difAnual} més a l’any que amb el mateix sou sense fills.' },
        { title: '{bruto} en 12 pagues', sub: 'Pagues extra prorratejades, sense fills', text: 'Sense pagues extra, les dotze nòmines són iguals: {neto}. Amb el mateix sou en 14 pagues cobraries {neto14} al mes i dues extres de {extra14}. A l’any és el mateix: {netoAnual}.' },
      ],
      terms: {
        heading: ['La teva nòmina,', 'línia a línia'],
        items: [
          ['Total meritat', 'El teu sou brut del mes, abans de cap descompte: salari base, complements i hores extra. Si cobres en 12 pagues, inclou la part de les extres.'],
          ['Base de cotització', 'La xifra sobre la qual es calculen les cotitzacions: el teu brut anual entre 12, amb les pagues extra repartides. El {year} no pot passar de {baseMax} al mes.'],
          ['Contingències comunes', 'El {pctComunes} de la base. Paga les baixes per malaltia comuna, la jubilació, la incapacitat permanent, les pensions de viduïtat i orfenesa i el permís per naixement i cura de menor.'],
          ['Atur', 'Un {pctDesempleo} amb contracte indefinit i un {pctDesempleoTemp} amb contracte temporal. Amb aquesta cotització generes el dret a l’atur.'],
          ['Formació professional', 'Un {pctFp} que finança la formació dels treballadors.'],
          ['MEI', 'El Mecanisme d’Equitat Intergeneracional: un {pctMei} a càrrec teu, i un altre {meiEmpresa} que hi posa l’empresa, per al Fons de Reserva de les pensions. Entre tots dos puja una dècima cada any fins al 2029.'],
          ['Cotització de solidaritat', 'Només si el teu sou supera la base màxima. Des del 2025 es paga un petit percentatge del que passa del límit; a càrrec teu, entre el {solMin} i el {solMax}.'],
          ['Retenció d’IRPF', 'Una bestreta de l’impost sobre la renda. L’empresa calcula el percentatge, el descompta de cada paga i l’ingressa a Hisenda. A la declaració es fa el compte final: si t’han retingut de més, t’ho tornen.'],
          ['Líquid a percebre', 'El que arriba al teu compte: el total meritat menys les cotitzacions i la retenció.'],
        ],
      },
    },
    faq: [
      ['Quant és el salari mínim el {year} i quant en queda net?', 'L’SMI del {year} és de {smiMes} al mes en 14 pagues, {smiAnual} l’any. Amb contracte indefinit i sense fills en queden {smiNeto} nets al mes i {smiExtra} a cada paga extra. ' + Y({
        2026: 'La nòmina porta una retenció del {smiTipo}, que recuperes si presentes la declaració de la renda, amb la deducció per a sous baixos, de fins a {dedImporte}.',
        2027: 'Des del 2027 aquesta nòmina no porta retenció d’IRPF: la deducció per a sous baixos, de fins a {dedImporte}, s’aplica ja a la nòmina i no cal esperar la declaració de la renda.',
      })],
      ['Quant puja el meu net si em pugen 1.000 € bruts?', 'Menys de 1.000 €. Amb 30.000 € bruts, passar a 31.000 € et deixa {sube1000} més a l’any, uns {sube1000Mes} a cada nòmina: la resta se’n va en cotitzacions i en una retenció una mica més alta. Prova-ho amb el teu sou.'],
      ['Per què la meva nòmina no coincideix amb el càlcul?', 'El més habitual: l’empresa ha recalculat la retenció perquè el sou t’ha canviat durant l’any, cobres alguna cosa en espècie (assegurança mèdica, cotxe d’empresa), el contracte dura menys d’un any i t’apliquen el mínim del 2 %, o les dades familiars que vas donar a l’empresa amb el model 145 no són les que has posat aquí. Compara el percentatge d’IRPF de la teva nòmina amb el de la calculadora.'],
      ['Puc demanar que em retinguin més IRPF?', 'Sí. Demana-ho per escrit a l’empresa almenys cinc dies abans que prepari la nòmina: aplicarà el percentatge que li diguis com a mínim fins a final d’any, i els següents mentre no demanis una altra cosa. Serveix si tens dos pagadors o altres ingressos i no vols que la declaració et surti a pagar.'],
      ['He de fer la declaració de la renda?', 'Si només tens el sou, no hi estàs obligat fins a 22.000 € l’any d’un únic pagador. Amb dos pagadors o més el límit baixa a 15.876 € quan el segon i els següents sumen més de 1.500 €. Encara que no hi estiguis obligat, et convé presentar-la si et surt a retornar.'],
    ],
  },
  finiquito: {
    guide: {
      heading: ['Tres quitances', 'resoltes'],
      intro: 'Una baixa voluntària, un acomiadament objectiu i un acomiadament improcedent amb antiguitat anterior al 2012, amb les regles del {year}.',
      rows: ['Antiguitat', 'Salari de l’últim mes', 'Vacances', 'Pagues extra', 'Indemnització', 'Total brut'],
      cases: [
        { title: 'Baixa voluntària', sub: '{bruto} bruts en 14 pagues', text: 'Te’n vas tu, de manera que no hi ha indemnització, però la quitança la cobres igualment. Et deuen {salario} pels {diasMes} dies treballats del mes, {vacaciones} per {vacDias} de vacances sense gaudir i {pagas} per la part ja generada de les pagues extra.' },
        { title: 'Acomiadament objectiu', sub: '{bruto} bruts en 12 pagues', text: 'Amb les pagues prorratejades, la liquidació és només el mes i les vacances: {liquidacion}. La indemnització són 20 dies per any treballat; amb {antiguedad} surten {diasIndem} de salari, {indemnizacion}.' },
        { title: 'Acomiadament improcedent', sub: '{bruto} bruts, a l’empresa des del 2008', text: 'El temps anterior al 12 de febrer de 2012 compta a 45 dies per any i el posterior a 33. Sumats són {diasIndem} de salari: {indemnizacion}. Amb la liquidació, {total} bruts.' },
      ],
      terms: {
        heading: ['Les paraules', 'de la quitança'],
        items: [
          ['Salari pendent', 'Els dies treballats de l’últim mes que encara no has cobrat.'],
          ['Vacances no gaudides', 'Els dies generats aquest any que no has fet. Es paguen, cotitzen a la Seguretat Social i endarrereixen l’atur: el dret comença quan s’acaben aquests dies.'],
          ['Pagues extra', 'La part ja generada de les pagues d’estiu i de Nadal. Si les cobres prorratejades cada mes, no en queda res pendent.'],
          ['Salari diari', 'El teu brut anual, amb les pagues extra, dividit entre 365. És la mesura de la indemnització: tants dies de salari per any treballat.'],
          ['Mensualitat', 'Trenta dies de salari. Els límits de la indemnització es compten així: 24 mensualitats són 720 dies.'],
          ['Preavís', 'Si te’n vas tu, has d’avisar amb l’antelació que marqui el conveni; l’habitual són 15 dies. En l’acomiadament objectiu és l’empresa la que avisa amb 15 dies, o te’ls paga.'],
          ['Salaris de tramitació', 'El que hauries cobrat des de l’acomiadament fins a la sentència. Es paguen si l’acomiadament és nul, o si és improcedent i l’empresa tria readmetre’t en comptes d’indemnitzar-te.'],
        ],
      },
    },
    faq: [
      ['Quina diferència hi ha entre acomiadament objectiu, improcedent i nul?', 'L’objectiu el justifica l’empresa amb una causa prevista a la llei, com les econòmiques o les organitzatives: 20 dies per any, amb un màxim de 12 mensualitats, que ha de posar a la teva disposició quan et lliura la carta. L’improcedent és el que no té causa suficient: 33 dies per any, tret que l’empresa prefereixi readmetre’t. El nul vulnera drets fonamentals o proteccions com la de l’embaràs: l’empresa t’ha de readmetre i pagar-te els salaris que has deixat de cobrar.'],
      ['La indemnització sempre està lliure d’IRPF?', 'No sempre. N’està exempta la quantitat que marca l’Estatut dels Treballadors, fins a 180.000 €. En l’acomiadament improcedent, l’exempció exigeix que la improcedència es reconegui en l’acte de conciliació o en una sentència. El que l’empresa pagui per sobre del mínim legal tributa, i la indemnització per fi de contracte temporal no n’està exempta.'],
      ['Quan comença l’atur si em paguen vacances?', 'Quan s’acaben aquests dies. Si a la quitança et paguen deu dies de vacances, el dret a l’atur neix quan s’acaba aquest període, i els 15 dies hàbils per demanar-lo es compten des d’aleshores. Aquest temps compta com a cotitzat.'],
      ['Què passa si l’empresa es retarda a pagar?', 'El salari que et deuen genera un interès de demora del 10 % de l’import pendent, i tens un any per reclamar-lo.'],
    ],
  },
  paro: {
    guide: {
      heading: ['Tres prestacions', 'resoltes'],
      intro: 'Tres casos amb les quanties i els límits del {year}, per a una feina a jornada completa.',
      rows: ['Base reguladora', 'Durada', 'Net al mes (70 %)', 'Net al mes (60 %)', 'Total'],
      cases: [
        { title: '{bruto} i un any cotitzat', sub: 'Sense fills a càrrec', text: 'Amb 12 mesos cotitzats et corresponen {duracion} d’atur, tots al 70 % de la base: {setenta} bruts, {neto70} un cop descomptada la teva cotització. En total, {total}.' },
        { title: '{bruto} i 30 mesos cotitzats', sub: 'Amb un fill a càrrec', text: 'Són {duracion} d’atur. Els sis primers cobres el 70 % de la base, {neto70} nets al mes; des del setè, el 60 %: {neto60}. En total, {total}.' },
        { title: '{bruto} i sis anys cotitzats', sub: 'Amb dos fills a càrrec', text: 'El 70 % de la teva base serien {setenta}, però amb dos fills o més el màxim és {max} al mes. Cobres aquest límit menys la teva cotització, {neto70}, durant els {duracion}: {total} en total.' },
      ],
      terms: {
        heading: ['Les paraules', 'de l’atur'],
        items: [
          ['Prestació contributiva', 'L’atur pròpiament dit. El cobres per haver cotitzat almenys 360 dies en els últims sis anys, i l’import depèn del teu sou.'],
          ['Base reguladora', 'La mitjana de les teves bases de cotització per atur dels últims 180 dies. D’aquí surten el 70 % i el 60 % que cobres.'],
          ['Situació legal d’atur', 'Haver perdut la feina sense voler-ho: acomiadament, fi de contracte o ERO. La baixa voluntària no dona dret a l’atur.'],
          ['IPREM', 'L’indicador amb què es fixen els màxims i els mínims: {iprem} al mes el {year}.'],
          ['Subsidi', 'Un ajut de quantia fixa per a qui esgota l’atur o no arriba als 360 dies cotitzats i compleix els requisits de rendes. Són {sub95} al mes els sis primers mesos, {sub90} els sis següents i {sub80} després.'],
          ['Pagament únic', 'Cobrar d’un sol cop l’atur que et queda per començar com a autònom. Pots demanar fins al 100 % per a la inversió inicial o per pagar les quotes, si et queden almenys tres mensualitats.'],
          ['Complement de suport a l’ocupació', 'Si la prestació se’t va reconèixer per més de 12 mesos, passats els nou primers pots demanar aquest complement, que permet cobrar una part de l’atur juntament amb un sou, amb les condicions que fixa el SEPE.'],
        ],
      },
    },
    faq: [
      ['Quin dia es cobra l’atur?', 'El SEPE paga per mesos vençuts, entre el dia 10 i el 15 del mes següent. Cada mensualitat és de 30 dies, tingui el mes els dies que tingui.'],
      ['Puc treballar a temps parcial i continuar cobrant l’atur?', 'Sí, si ho sol·licites: el SEPE descompta de la prestació la part proporcional a les hores que treballes. A més, en les prestacions nascudes des de l’abril del 2025 i reconegudes per més de 12 mesos, passats els nou primers pots demanar el complement de suport a l’ocupació, que permet cobrar una part de l’atur juntament amb un sou, a jornada completa o parcial, amb les condicions que fixa el SEPE.'],
      ['Puc cobrar l’atur d’un sol cop per fer-me autònom?', 'Sí, amb el pagament únic. Pots demanar fins al 100 % del que et queda per a la inversió d’inici, per pagar les quotes d’autònom o per a totes dues coses. T’han de quedar almenys tres mensualitats, no el pots haver cobrat en els quatre anys anteriors i l’has de demanar abans de començar l’activitat.'],
      ['Cotitzo per a la jubilació mentre cobro l’atur?', 'Sí. El SEPE ingressa les teves cotitzacions durant tota la prestació contributiva i et descompta només la teva part, el {pctParo}. Aquest temps compta per a la teva pensió.'],
      ['He de fer la declaració de la renda per cobrar l’atur?', 'No pel fet de cobrar-lo: l’obligació que es va imposar a tots els perceptors es va suprimir el 2026. Només l’has de presentar si t’hi obliguen les regles generals, per exemple si has tingut dos pagadors, l’empresa i el SEPE, el segon t’ha pagat més de 1.500 € i entre tots dos has guanyat més de 15.876 € durant l’any.'],
    ],
  },
  hora: {
    guide: {
      heading: ['Tres tarifes', 'resoltes'],
      intro: 'Tres objectius d’ingressos convertits en preu per hora, amb la quota d’autònoms i l’IRPF del {year}.',
      rows: ['Facturació a l’any', 'Hores facturables', 'Quota d’autònoms', 'IRPF estimat', 'Preu per hora', 'Preu per dia'],
      cases: [
        { title: '{netoMes} nets al mes', sub: '{horasSemana} hores facturables a la setmana', text: 'Amb {gastosMes} de despeses al mes i {semanasLibres} setmanes lliures a l’any, has de facturar {facturacion}. Repartits entre {horas} hores facturables, són {hora} l’hora.' },
        { title: '{netoMes} nets al mes', sub: '{horasSemana} hores a la setmana i {gastosMes} de despeses', text: 'El compte puja a {facturacion}: {cuota} de quota d’autònoms i {irpf} d’IRPF a l’any. Són {hora} l’hora, o {dia} per dia de feina.' },
        { title: '{netoMes} nets al mes', sub: '{semanasLibres} setmanes lliures a l’any', text: 'Per a aquest net cal facturar {facturacion}. De tot el que cobres, el {pctNeto} acaba sent teu; la resta són despeses, quota i impostos.' },
      ],
      terms: {
        heading: ['El que entra', 'a la teva tarifa'],
        items: [
          ['Hores facturables', 'Les hores que un client et paga. No hi compten les de buscar clients, fer pressupostos, facturar o formar-te.'],
          ['Setmanes lliures', 'Vacances, festius i dies de baixa. Són setmanes en què no factures però continues pagant quota i despeses: amb sis de lliures, l’any en té 46 de feina.'],
          ['Despeses del negoci', 'El que pagues per poder treballar: programes, equip, gestoria, assegurança, coworking, formació. Si te les oblides, surten de la teva butxaca.'],
          ['Quota d’autònoms', 'Depèn del que guanyes, no de les hores que treballes. La calculadora busca el tram que et toca amb la facturació que necessites.'],
          ['IRPF', 'L’impost sobre el teu benefici. Aquí s’estima amb l’escala general i el mínim personal, sense deduccions.'],
          ['Preu per dia', 'El teu preu per hora multiplicat per les hores facturables d’un dia: les de la setmana entre cinc.'],
        ],
      },
    },
    faq: [
      ['Quines despeses hi he d’incloure?', 'Totes les que pagues per treballar: programes i subscripcions, ordinador i equip, gestoria, assegurança de responsabilitat civil, coworking, telèfon i formació. Suma-les al mes; el que pagues un cop l’any, divideix-ho entre dotze.'],
      ['Cobro per hora o per projecte?', 'El preu per hora és la teva referència interna. Per a un projecte, estima les hores, afegeix-hi un marge per a imprevistos i multiplica. Així el client veu un preu tancat i tu saps que cobreix els teus costos.'],
      ['Cada quant he de revisar la tarifa?', 'Almenys un cop l’any, quan canvien les quotes d’autònoms i les teves despeses, i sempre que canviï el teu tram d’ingressos. Quan se t’acabi la tarifa plana, torna a calcular: la quota passa de {tarifaPlana} al mes a la del teu tram.'],
    ],
  },
  autonomos: {
    guide: {
      heading: ['Tres quotes', 'resoltes'],
      intro: 'Un primer any amb tarifa plana i dos casos per trams, amb la taula i el tipus del {year}.',
      rows: ['Rendiment computable', 'Tram', 'Base de cotització', 'Quota al mes', 'Quota a l’any'],
      cases: [
        { title: 'Primer any amb tarifa plana', sub: '{ingresos} d’ingressos i {gastos} de despeses al mes', text: 'Durant els dotze primers mesos pagues {cuota} al mes, guanyis el que guanyis. Sense tarifa plana, amb aquests ingressos series al tram {tramoN} i pagaries {cuotaTabla}: t’estalvies {ahorro} durant l’any.' },
        { title: '{ingresos} d’ingressos al mes', sub: '{gastos} de despeses, sense tarifa plana', text: 'Ingressos menys despeses donen {rendimiento}; traient-ne el 7 % de despeses genèriques, {computable}. Això és el tram {tramoN}: base mínima de {base} i {cuota} al mes, {anual} a l’any.' },
        { title: '{ingresos} d’ingressos al mes', sub: '{gastos} de despeses, sense tarifa plana', text: 'Amb {computable} de rendiment computable ets al tram {tramoN}. La quota mínima és de {cuota} al mes, un {pctSobreRend} del que et queda després de despeses.' },
      ],
      terms: {
        heading: ['Les paraules', 'de la quota'],
        items: [
          ['Rendiment net', 'Els teus ingressos menys les despeses deduïbles de l’activitat. És el que guanyes de veritat, abans de la quota i de l’IRPF.'],
          ['Despeses genèriques', 'Un 7 % que la Seguretat Social resta del rendiment abans de mirar el teu tram, sense que l’hagis de justificar. Si ets societari, un 3 %.'],
          ['Tram', 'Cadascun dels 15 esglaons de la taula. El teu rendiment computable decideix a quin ets i, amb ell, la teva base mínima.'],
          ['Base de cotització', 'La xifra sobre la qual pagues. Dins del teu tram en pots triar qualsevol entre la mínima i la màxima: amb una base més alta pagues més quota i també cobres més de baixa o de jubilació.'],
          ['Tipus de cotització', 'El {tipoAutonomos} de la base: 28,3 % de contingències comunes, 1,3 % de contingències professionals, 0,9 % de cessament d’activitat, 0,1 % de formació i {meiAutonomoCorto} de MEI.'],
          ['Regularització', 'Cada any la Seguretat Social compara el que has cotitzat amb el que has guanyat segons Hisenda. Si t’has quedat curt, et reclama la diferència; si has pagat de més, te la torna.'],
          ['Cessament d’activitat', 'L’atur dels autònoms. Si compleixes els requisits, cobres el 70 % de la teva base.'],
        ],
      },
    },
    faq: [
      ['Quin dia es paga la quota d’autònoms?', 'L’últim dia hàbil de cada mes. El pagament és per domiciliació bancària, que és obligatòria.'],
      ['La quota d’autònoms desgrava?', 'Sí. És una despesa deduïble de la teva activitat: redueix el benefici sobre el qual pagues IRPF.'],
      ['Cobro alguna cosa si em poso malalt?', 'Sí, a partir del quart dia de baixa per malaltia comuna: el 60 % de la teva base de cotització fins al dia 20 i el 75 % des del 21. Per això importa la base que tries.'],
      ['I si a més treballo per compte d’altri?', 'És la pluriactivitat: cotitzes en tots dos règims. Si les cotitzacions per contingències comunes de tots dos sumen més de {pluriLimite}, la Seguretat Social et torna d’ofici la meitat de l’excés, amb el límit de la meitat del que has pagat com a autònom per aquest concepte.'],
      ['Quant puja la quota quan s’acaba la tarifa plana?', 'Passes a pagar la del teu tram. Amb 2.500 € d’ingressos i 400 € de despeses al mes, de {tarifaPlana} a {cuotaEjemplo}: {ahorroPlana} més a l’any. Convé tenir-ho previst des del primer dia.'],
    ],
  },
  factura: {
    guide: {
      heading: ['Tres factures', 'resoltes'],
      intro: 'La mateixa base amb dues retencions diferents i una factura calculada a l’inrevés, des del que vols cobrar.',
      rows: ['Base imposable', 'IVA', 'Retenció d’IRPF', 'Total a cobrar', 'El que és teu'],
      cases: [
        { title: 'Professional que factura a una empresa', sub: 'IVA del 21 % i retenció del 15 %', text: 'Sobre {base} de base hi sumes {iva} d’IVA i en restes {irpf} de retenció: el client et paga {total}. L’IVA no és teu, l’ingresses a Hisenda. El que és teu són {tuyo}, i la retenció ja és IRPF pagat.' },
        { title: 'Els primers anys d’activitat', sub: 'IVA del 21 % i retenció reduïda del 7 %', text: 'Amb la retenció del 7 % cobres {total} en comptes de {total15}: {difRetencion} més per factura. No pagues menys impost, l’avances més a poc a poc, i la diferència apareix a la declaració de la renda.' },
        { title: 'Vols cobrar {total} exactes', sub: 'Calculada des del total', text: 'Perquè t’arribin {total}, la base ha de ser {base}: el total dividit entre 1,06. A aquesta base s’hi sumen {iva} d’IVA i se’n resten {irpf} de retenció.' },
      ],
      terms: {
        heading: ['Les parts', 'd’una factura'],
        items: [
          ['Base imposable', 'El preu de la teva feina sense impostos. Sobre aquesta xifra es calculen l’IVA i la retenció.'],
          ['IVA repercutit', 'L’IVA que cobres al client. No és un ingrés: el guardes i l’ingresses cada trimestre, després de restar-ne l’IVA de les teves compres.'],
          ['Retenció', 'La part que el client paga a Hisenda en nom teu: el 15 %, o el 7 % l’any que comences i els dos següents si l’any anterior no tenies activitat i li ho comuniques.'],
          ['Dades obligatòries', 'Número i sèrie, data, nom, NIF i domicili de qui l’emet i de qui la rep, descripció del servei, base, tipus d’IVA i quota per separat.'],
          ['Model 303', 'La declaració trimestral de l’IVA: el que has cobrat menys el que has pagat.'],
          ['Model 130', 'El pagament a compte trimestral de l’IRPF: el 20 % del teu benefici acumulat de l’any. No el presentes si l’any anterior almenys el 70 % dels teus ingressos portava retenció.'],
          ['Inversió del subjecte passiu', 'La menció que porta la factura quan l’IVA el declara el client i no tu, com quan prestes serveis a una empresa d’un altre país de la Unió Europea.'],
        ],
      },
    },
    faq: [
      ['Quines dades ha de portar una factura?', 'Número i sèrie, data d’expedició, el teu nom, NIF i domicili i els del client, la descripció del servei amb el preu sense impostos, el tipus d’IVA i la quota per separat. Si l’operació es va fer en una altra data, també aquesta data; i si està exempta o porta inversió del subjecte passiu, la menció corresponent.'],
      ['Com facturo a una empresa d’un altre país de la Unió Europea?', 'Sense IVA espanyol. Els serveis a un empresari d’un altre Estat membre tributen al seu país, de manera que la factura porta la menció «inversió del subjecte passiu». Has d’estar donat d’alta al registre d’operadors intracomunitaris (ROI) i declarar l’operació al model 349.'],
      ['Des de quan és obligatori VeriFactu?', 'Els programes de facturació han d’estar adaptats abans del 6 d’octubre de 2028, la mateixa data per a empreses i autònoms. La va fixar el novembre del 2026 el Reial decret llei 43/2026, que va endarrerir els terminis anteriors i que el Congrés encara ha de convalidar.'],
      ['En quant de temps m’han de pagar una factura?', 'Si el client és una empresa o un altre autònom, en 30 dies naturals des que rep el servei. Es pot pactar un termini més llarg, però mai de més de 60 dies.'],
      ['He de presentar el model 130?', 'Sí, cada trimestre, tret que l’any anterior almenys el 70 % dels teus ingressos professionals portés retenció. Pagues el 20 % del benefici acumulat de l’any, menys les retencions que ja t’han practicat i el que vas ingressar en els trimestres anteriors.'],
    ],
  },
  comparar: {
    guide: {
      heading: ['Tres sous', 'comparats'],
      intro: 'El que hauries de facturar com a autònom per quedar-te el mateix net que amb tres sous diferents, amb les regles del {year}.',
      rows: ['Net en nòmina', 'Cost per a l’empresa', 'Quota d’autònoms', 'IRPF estimat', 'Facturar a l’any', 'Sobre el teu brut'],
      cases: [
        { title: '{bruto} de sou brut', sub: '{gastos} de despeses a l’any com a autònom', text: 'En nòmina et queden {neto} a l’any. Per al mateix com a autònom hauries de facturar {facturacion}: {cuota} de quota, {irpf} d’IRPF i {gastos} de despeses. Un {extra} més que el teu brut.' },
        { title: '{bruto} de sou brut', sub: '{gastos} de despeses a l’any com a autònom', text: 'A l’empresa li costes {coste} a l’any. Com a autònom hauries de facturar {facturacion}, {mes} al mes, per quedar-te els mateixos {neto}.' },
        { title: '{bruto} de sou brut', sub: '{gastos} de despeses a l’any com a autònom', text: 'Com més alt és el sou, menys pesa la quota, que és gairebé un cost fix. Aquí n’hi hauria prou amb facturar {facturacion}, un {extra} més que el teu brut.' },
      ],
      terms: {
        heading: ['El que canvia', 'quan et fas autònom'],
        items: [
          ['Cotització', 'En nòmina pagues el {pctSS} de la base i l’empresa un altre {ssEmpresa}. Com a autònom pagues tu la quota sencera, segons el teu tram d’ingressos.'],
          ['Vacances i festius', 'L’assalariat els cobra. L’autònom, si no treballa, no factura: la seva tarifa ha de cobrir també aquestes setmanes.'],
          ['Atur', 'L’assalariat té prestació d’atur. L’autònom té el cessament d’activitat: el 70 % de la seva base, si compleix els requisits.'],
          ['Baixes', 'Tots dos cobren des del quart dia d’una malaltia comuna, però l’autònom sobre la base que ha triat, que sol ser més baixa que un sou.'],
          ['Despeses', 'Programes, equip, gestoria o assegurances: en nòmina les paga l’empresa; com a autònom, tu. A canvi, les pots deduir.'],
          ['Autònom dependent (TRADE)', 'El que rep d’un sol client almenys el 75 % dels seus ingressos. Continua pagant la seva quota, però té dret a 18 dies hàbils de descans a l’any.'],
          ['Fals autònom', 'Qui factura però treballa com un empleat: amb l’horari, els mitjans i les ordres d’una empresa. La relació és laboral encara que el contracte digui una altra cosa, i es pot reclamar.'],
        ],
      },
    },
    faq: [
      ['Puc ser assalariat i autònom alhora?', 'Sí, se’n diu pluriactivitat. Cotitzes en tots dos règims i, si les cotitzacions per contingències comunes de tots dos sumen més de {pluriLimite}, la Seguretat Social et torna d’ofici la meitat de l’excés.'],
      ['Quant canvia el compte amb la tarifa plana?', 'Força el primer any. Amb 30.000 € bruts, per igualar el teu net hauries de facturar {factPlana} amb tarifa plana i {factNormal} sense: {difPlana} de diferència. Si penses en més d’un any, fes el compte amb la quota normal.'],
      ['Què és un autònom dependent o TRADE?', 'Un autònom que rep d’un sol client almenys el 75 % dels seus ingressos. La llei li reconeix 18 dies hàbils d’interrupció a l’any, però continua pagant la seva quota i no té les vacances pagades ni l’atur d’un assalariat.'],
    ],
  },
};

export const GUIDE = { es: withYearText(es, 'es'), ca: withYearText(ca, 'ca') };
