# Quantneto: calculadores de sou i autònoms (2026)

Web estàtica (Astro) amb set calculadores, en castellà i català:

| Pàgina | Castellà | Català |
|---|---|---|
| Sou net | `/` | `/ca/` |
| Quitança (finiquito) i indemnització | `/finiquito-indemnizacion/` | `/ca/quitanca-indemnitzacio/` |
| Prestació d'atur | `/prestacion-paro/` | `/ca/prestacio-atur/` |
| Quota d'autònoms | `/cuota-autonomos/` | `/ca/quota-autonoms/` |
| Factura amb IVA i IRPF | `/factura-iva-irpf/` | `/ca/factura-iva-irpf/` |
| Preu per hora | `/precio-hora-freelance/` | `/ca/preu-hora-freelance/` |
| Assalariat o autònom | `/asalariado-o-autonomo/` | `/ca/assalariat-o-autonom/` |

## Tecnologia

- **Astro**: genera pàgines estàtiques (ràpides i bones per a Google).
- **Three.js**: les tres piles de bitllets d'euro de la portada, que es reparteixen i salten d'una pila a l'altra com feien les monedes, amb la quantitat exacta de cada resultat (`src/scripts/cash.js`). Els bitllets són il·lustracions pròpies (colors, mides i valors reals, sense el disseny oficial del BCE). Es carrega quan la pàgina ja està llesta, només si hi ha WebGL; sense, la web funciona igual.
- **GSAP + ScrollTrigger**: animacions lligades al scroll (`src/scripts/motion.js`). No es carrega si el visitant demana menys moviment.
- CSS i JavaScript propis per a la resta (càlcul en directe, comptador de xifres, transicions entre calculadores).

## Ordres

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # 37 proves de la lògica fiscal i laboral (AEAT, ET, LGSS) i dels textos
npm run build    # genera dist/
```

## Abans de publicar (obligatori)

1. `src/config.js` ja té el domini (`quantneto.com`), el correu i les dades del titular que exigeix la LSSI.
2. Si canvies el domini, torna a generar les imatges `public/og-*.png` (`.tools/og.html`) si vols que hi surti.

## Publicar a Cloudflare Pages amb el teu domini

1. Puja la carpeta a un repositori de GitHub.
2. Cloudflare → Workers & Pages → Create → Pages → connecta el repositori.
   - Build command: `npm run build`
   - Output directory: `dist`
3. Custom domains → afegeix el teu domini. Si el compres a Cloudflare Registrar, el DNS es configura sol.
   - Si el panell crea el projecte com a Worker (ordre de desplegament `npx wrangler deploy`), també funciona: `wrangler.jsonc` li diu que només pugi els fitxers de `dist`.
4. Cloudflare aplica automàticament `public/_headers` (seguretat i memòria cau).
5. Dona d'alta el domini a Google Search Console i envia `https://el-teu-domini/sitemap-index.xml`.

## Canvi d'any

La web aplica les regles d'un sol any, el de `DEFAULT_YEAR` a `src/lib/year.js`. Per passar-la al 2027:

1. Mira a `src/lib/params.js` què hi ha a `pendiente` del 2027 i comprova al BOE si ja s'ha publicat (base màxima, taula d'autònoms, tarifa plana, algorisme de retencions de l'AEAT). Posa-hi la xifra oficial i treu-la de la llista.
2. Prova-ho sense tocar res més: `$env:QUANT_YEAR = '2027'; npm test; npm run build` (PowerShell) i mira la web amb `npm run preview`. En acabar, `Remove-Item Env:QUANT_YEAR`: la variable es queda a la terminal i una construcció posterior sortiria amb l'any equivocat.
3. Canvia `DEFAULT_YEAR` a 2027 i la data `updated` de `src/config.js`, afegeix una línia al registre de canvis (`src/lib/i18n.js`) i publica.
4. Abans de publicar, revisa també el que no canvia sol:
   - la pàgina `/nomina-2027/` (`src/lib/i18n-year.js`): l'apartat del que falta per publicar i la nota de la taula;
   - `MethodPage.astro`: l'enllaç i la data de l'algorisme de l'AEAT (`SRC.aeat`, «versió del 10 de setembre»);
   - la frase de fonts del 2027 a `src/lib/i18n.js` (`sources`), que diu «mentre no es publiquin»;
   - l'escala de l'IRPF, els límits de l'article 81, la reducció per rendiments del treball i els mínims familiars, que són a `tax.js` i valen per a tots dos anys: si el 2027 en canvia algun, s'han de passar a `params.js`;
   - les imatges per a xarxes `public/og-es.png` i `og-ca.png` (es regeneren des de `.tools/og-es.html` i `og-ca.html`), que mostren una nòmina del 2026;
   - els llindars escrits a mà de la declaració de la renda (22.000 € i 15.876 €) a `src/lib/i18n-guide.js`;
   - els vídeos de `src/lib/videos.js` porten l'any de les seves regles: afegeix-hi els nous del 2027.

Els casos resolts a mà de `tests/tax.test.js` són del 2026 i es comproven sempre amb les regles d'aquell any; les del 2027 són a `tests/year.test.js`.

## On hi ha cada cosa

- `src/lib/tax.js`: les fórmules (Seguretat Social, retenció d'IRPF, trams d'autònoms, quitança, atur).
- `src/lib/params.js`: les xifres de cada any (cotitzacions, salari mínim, deduccions, taula d'autònoms), amb la norma de cadascuna. El que encara no s'ha publicat per a un any s'apunta a `pendiente`.
- `src/lib/year.js`: l'any que aplica tota la web. Vegeu «Canvi d'any».
- `src/lib/yeartext.js`: l'any i les xifres anuals que surten als textos (`{year}`, `{ssTotal}`, `{baseMaxima}`…) i les frases amb una versió per any (`Y({ 2026: '…', 2027: '…' })`).
- `src/lib/yearpage.js`, `src/lib/i18n-year.js` i `src/components/YearPage.astro`: la pàgina «Nòmina 2027: què canvia» (`/nomina-2027/`), que compara els mateixos sous amb les regles dels dos anys.
- `src/lib/i18n.js`: els textos de la interfície en castellà i català.
- `src/lib/i18n-guide.js`: els casos resolts, el vocabulari i les preguntes afegides amb ells. Les xifres entre claus les omple `src/lib/guide.js` amb les funcions de les calculadores; les que canvien cada any surten de `yeartext.js`, i les escrites a mà s'han de revisar cada gener.
- `src/components/CalcPage.astro`: la pàgina de cada calculadora.
- `src/lib/salary.js`, `src/lib/i18n-salary.js`, `src/components/SalaryPage.astro` i `SalaryHub.astro`: les pàgines per sou brut (`/sueldo-neto/30000-euros-brutos/`, `/ca/sou-net/30000-euros-bruts/`) i la seva taula general. La llista de sous és a `SALARIES`; totes les xifres surten de `tax.js`.
- `src/scripts/app.js`: la interacció (càlcul en directe, compartir, seccions, preguntes freqüents).
- `src/styles/global.css`: el sistema de disseny (tokens, tipografia Jost, paleta sorra i molsa).

## Imatges i vídeo

Les peces de la franja «Cinc segles fent comptes» són d'arxius oberts, amb el crèdit visible sota cada una:

- Narziss Renner, *Fuggerkontor* (1517), domini públic, Wikimedia Commons.
- Philip van Dijk, *The Bookkeeper* (1725), domini públic, Mauritshuis via Wikimedia Commons.
- National Photo Company, *Carpenter shop* (c. 1920), domini públic, Library of Congress.
- Archives New Zealand, *Head Office typists room* (1959), CC BY 2.0.
- Erik Pålsson, *Olivetti Dora portable typewriter* (vídeo), CC BY 3.0.

Els retalls WebP es regeneren amb `node .tools/img.mjs` (necessita `sharp`, inclòs com a dependència de desenvolupament).

## Activar Google AdSense

Tot està preparat i apagat. Quan Google aprovi el compte:

1. A `src/config.js`, posa el codi a `ads.client` (`ca-pub-…`) i els ID de dos blocs d'anunci a `ads.slots` (un sota la calculadora i un abans de les preguntes freqüents).
2. A AdSense → *Privacitat i missatges* → *RGPD*, crea i publica el missatge de consentiment (és gratuït i està certificat per Google).
3. `git push`. En publicar-se, s'activen sols:
   - els espais d'anunci, amb l'alçada reservada perquè la pàgina no salti;
   - l'`ads.txt`;
   - la política de seguretat (CSP) amb els dominis de Google;
   - l'enllaç "Preferències de privacitat" al peu;
   - el text legal de galetes i publicitat.

Si actives Cloudflare Web Analytics, posa `cloudflareAnalytics: true` perquè la CSP en permeti l'script.

## Privacitat

Mentre AdSense estigui apagat no hi ha galetes ni analítica. Els valors es calculen al navegador i es desen només a l'emmagatzematge local de cada visitant. En activar AdSense, el consentiment i el text legal canvien sols (vegeu més amunt).
