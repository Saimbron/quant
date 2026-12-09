// The channel's Shorts and the pages each one belongs to. The pages only link to YouTube: nothing is
// embedded, so no third-party request is made and the thumbnails are our own copies (public/img/yt).
// To add a video: its id, the year of the rules it uses, its title as on YouTube, where it should
// appear, and the thumbnail (https://i.ytimg.com/vi/<id>/oar2.jpg resized to 270 and 540 px wide, WebP).
export const CHANNEL = { url: 'https://www.youtube.com/@quantneto', handle: '@quantneto' };

export const VIDEOS = [
  { id: 'rMwS-qug6vA', year: 2026, title: '30.000 € brutos NO son 2.500 al mes', calcs: ['sueldo'], salaries: [30000] },
  { id: 'QcYv_ufkXOk', year: 2026, title: '¿12 pagas o 14? Lo que cobras cada mes con el mismo sueldo', calcs: ['sueldo'], salaries: 'all' },
  { id: 'OSr1CvCXi10', year: 2026, title: 'Te suben 100 € al mes: esto es lo que te llega', calcs: ['sueldo'], salaries: 'all' },
  { id: 'xUjlhj5yuCE', year: 2026, title: '¿Hasta qué día trabajas para Hacienda?', calcs: ['sueldo'] },
  // On YouTube these two carry each other's title and description (seen on 2026-12-09). Here each one
  // goes by what the video shows, which is also what its thumbnail shows.
  { id: '0mCvWWLYscs', year: 2026, title: '¿Cuánto cobras de paro según tu sueldo?', calcs: ['paro'] },
  { id: 'aAzVQH5QGE4', year: 2026, title: 'Cuota de autónomos: lo que pagas según lo que ganas', calcs: ['autonomos'] },
  { id: '5ySdPvR__-4', year: 2026, title: 'Autónomo: cuánto tienes que facturar para cobrar como un asalariado', calcs: ['comparar'] },
  { id: 'aj_xR_RSbBo', year: 2026, title: 'Autónomo: cuánto tienes que facturar para ganar 2.000 €', calcs: ['hora', 'comparar', 'autonomos'] },
];

export const videoUrl = (id) => `https://www.youtube.com/shorts/${id}`;

// Videos for a calculator page, or for the page of one gross salary (its own first, then the general ones)
export function videosFor({ calc, salary }) {
  if (salary != null) {
    const own = VIDEOS.filter((v) => Array.isArray(v.salaries) && v.salaries.includes(salary));
    const general = VIDEOS.filter((v) => v.salaries === 'all');
    return [...own, ...general];
  }
  return VIDEOS.filter((v) => v.calcs.includes(calc));
}

export const VIDEO_TEXT = {
  es: {
    heading: ['En vídeo,', 'en un minuto'],
    intro: 'Estas cuentas, explicadas en nuestro canal de YouTube.',
    watch: 'Ver en YouTube',
    rules: 'Reglas de {year}',
    newTab: '(se abre en una pestaña nueva)',
    channel: 'Todos los vídeos en el canal',
    footer: 'YouTube',
  },
  ca: {
    heading: ['En vídeo,', 'en un minut'],
    intro: 'Aquests comptes, explicats al nostre canal de YouTube. Els vídeos són en castellà.',
    watch: 'Mira’l a YouTube',
    rules: 'Regles del {year}',
    newTab: '(s’obre en una pestanya nova)',
    channel: 'Tots els vídeos al canal',
    footer: 'YouTube',
  },
};
