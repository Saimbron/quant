// The channel's Shorts and the pages each one belongs to. The pages only link to YouTube: nothing is
// embedded, so no third-party request is made and the thumbnails are our own copies (public/img/yt).
// To add a video: its id, the day it was published, its title as on YouTube, where it should appear,
// and the thumbnail (https://i.ytimg.com/vi/<id>/oar2.jpg resized to 270 and 540 px wide, WebP).
export const CHANNEL = { url: 'https://www.youtube.com/@quantneto', handle: '@quantneto' };

export const VIDEOS = [
  { id: 'rMwS-qug6vA', date: '2026-12-03', title: '30.000 € brutos NO son 2.500 al mes', calcs: ['sueldo'], salaries: [30000] },
  { id: 'QcYv_ufkXOk', date: '2026-12-08', title: '¿12 pagas o 14? Lo que cobras cada mes con el mismo sueldo', calcs: ['sueldo'], salaries: 'all' },
  { id: 'OSr1CvCXi10', date: '2026-12-04', title: 'Te suben 100 € al mes: esto es lo que te llega', calcs: ['sueldo'], salaries: 'all' },
  { id: 'xUjlhj5yuCE', date: '2026-12-03', title: '¿Hasta qué día trabajas para Hacienda?', calcs: ['sueldo'] },
  { id: 'aj_xR_RSbBo', date: '2026-12-06', title: '¿Cuánto cobras de paro según tu sueldo?', calcs: ['paro'] },
  { id: '0mCvWWLYscs', date: '2026-12-05', title: 'Autónomo: cuánto tienes que facturar para ganar 2.000 €', calcs: ['hora', 'comparar', 'autonomos'] },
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
    intro: 'Las mismas cuentas, contadas en nuestro canal de YouTube.',
    watch: 'Ver en YouTube',
    channel: 'Todos los vídeos en el canal',
    note: '',
    footer: 'YouTube',
  },
  ca: {
    heading: ['En vídeo,', 'en un minut'],
    intro: 'Els mateixos comptes, explicats al nostre canal de YouTube. Els vídeos són en castellà.',
    watch: 'Mira’l a YouTube',
    channel: 'Tots els vídeos al canal',
    note: 'en castellà',
    footer: 'YouTube',
  },
};
