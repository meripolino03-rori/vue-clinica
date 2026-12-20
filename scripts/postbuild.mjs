// ============================================================
//  Post-build para GitHub Pages
//  - Crea un .html por cada ruta (así /contacto no da 404 al recargar)
//    con su título, descripción y canonical propios (mejor SEO).
//  - Crea 404.html (GitHub Pages lo sirve para rutas inexistentes
//    y Vue muestra la página 404 personalizada).
//  - Inyecta los datos estructurados (JSON-LD) de la clínica.
//  - Genera sitemap.xml y robots.txt.
// ============================================================
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE } from '../src/config/site.js'
import { articulos } from '../src/data/blog.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
let base = readFileSync(join(dist, 'index.html'), 'utf8')

// Precarga de las fuentes más usadas: llegan antes de pintar la página
// y el texto no "salta" al cambiar de la fuente del sistema a Nunito.
{
  const pesos = ['400', '700', '900']
  const fuentes = readdirSync(join(dist, 'assets')).filter(f => pesos.some(p => f.startsWith(`nunito-latin-${p}-normal`) && f.endsWith('.woff2')))
  const ruta = new URL(SITE.url + '/').pathname
  const links = fuentes.map(f => `<link rel="preload" href="${ruta}assets/${f}" as="font" type="font/woff2" crossorigin>`).join('\n    ')
  base = base.replace('</head>', `    ${links}\n  </head>`)
}
const today = new Date().toISOString().slice(0, 10)

// Metadatos de cada página (mismos textos que en src/router/index.js)
const paginas = [
  { path: '/', prioridad: '1.0', title: 'Clínica Dental en Huánuco | San Martín de Porres', description: 'Clínica odontológica en Huánuco para niños y adultos: odontopediatría, ortodoncia, carillas, endodoncia, limpieza y blanqueamiento. Agenda tu cita por WhatsApp.' },
  { path: '/servicios/infantil', prioridad: '0.9', title: 'Odontopediatría: dentista para niños en Huánuco | San Martín de Porres', description: 'Dentista para niños en Huánuco: prevención, caries infantil, selladores y atención amigable para que tu hijo sonría sin miedo.' },
  { path: '/servicios/adultos', prioridad: '0.9', title: 'Odontología para adultos en Huánuco | San Martín de Porres', description: 'Limpieza, ortodoncia, carillas, endodoncia, prótesis y blanqueamiento para adultos en Huánuco. Diagnóstico personalizado.' },
  { path: '/contacto', prioridad: '0.8', title: 'Contacto y ubicación en Huánuco | San Martín de Porres', description: 'Visítanos en Jr. 28 de Julio 844, Huánuco, frente a la RENIEC. Horarios, teléfono y WhatsApp para agendar tu cita dental.' },
  { path: '/nosotros', prioridad: '0.7', title: 'Nosotros y nuestro equipo de odontólogos | San Martín de Porres', description: 'Conoce a los cirujanos dentistas colegiados de la Clínica Dental San Martín de Porres en Huánuco: atención cercana para niños y adultos.' },
  { path: '/blog', prioridad: '0.6', title: 'Blog de salud dental | San Martín de Porres', description: 'Consejos de salud bucal para toda la familia: prevención, ortodoncia, blanqueamiento, encías y cuidado dental infantil.' },
  ...articulos.map(a => ({ path: `/blog/${a.slug}`, prioridad: '0.5', title: `${a.titulo} | San Martín de Porres`, description: a.resumen, image: a.imagen?.startsWith('/') ? new URL(a.imagen, SITE.url).href : a.imagen })),
  { path: '/aviso-legal', prioridad: '0.2', title: 'Aviso legal | San Martín de Porres', description: 'Aviso legal de la web de la Clínica Dental San Martín de Porres.' },
  { path: '/politica-de-privacidad', prioridad: '0.2', title: 'Política de privacidad | San Martín de Porres', description: 'Cómo tratamos tus datos personales conforme a la Ley N.º 29733 de Protección de Datos Personales.' },
  { path: '/politica-de-cookies', prioridad: '0.2', title: 'Política de cookies | San Martín de Porres', description: 'Qué cookies usa esta web y cómo gestionarlas.' },
]

const DIAS = { Monday: 'Mo', Tuesday: 'Tu', Wednesday: 'We', Thursday: 'Th', Friday: 'Fr', Saturday: 'Sa', Sunday: 'Su' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  '@id': `${SITE.url}/#clinica`,
  name: SITE.nombre,
  description: SITE.descripcion,
  url: `${SITE.url}/`,
  image: `${SITE.url}/og-image.jpg`,
  logo: `${SITE.url}/icon-512.png`,
  telephone: SITE.telefono,
  ...(SITE.email ? { email: SITE.email } : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.direccion.calle,
    addressLocality: SITE.direccion.ciudad,
    addressRegion: SITE.direccion.region,
    addressCountry: SITE.direccion.pais,
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  openingHoursSpecification: SITE.horarios.map(h => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.schema.days,
    opens: h.schema.opens,
    closes: h.schema.closes,
  })),
  openingHours: SITE.horarios.map(h => `${h.schema.days.map(d => DIAS[d]).join(',')} ${h.schema.opens}-${h.schema.closes}`),
  areaServed: 'Huánuco',
  medicalSpecialty: ['Dentistry', 'Pediatric', 'Orthodontic'],
  sameAs: Object.values(SITE.redes),
}

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function render({ path, title, description, image }, { noindex = false } = {}) {
  const url = SITE.url + (path === '/' ? '/' : path)
  let html = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace('<!--JSONLD-->', `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`)
  if (image) html = html.replace(/(<meta property="og:image" content=")[^"]*/, `$1${image}`)
  if (noindex) html = html.replace(/(<meta name="robots" content=")[^"]*/, '$1noindex, follow')
  return html
}

for (const p of paginas) {
  // /contacto -> contacto.html (GitHub Pages lo sirve sin redirección ni barra final)
  const out = p.path === '/' ? join(dist, 'index.html') : join(dist, `${p.path}.html`)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, render(p))
}

writeFileSync(join(dist, '404.html'), render(
  { path: '/404', title: 'Página no encontrada | San Martín de Porres', description: 'La página que buscas no existe.' },
  { noindex: true },
))

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map(p => `  <url>
    <loc>${SITE.url}${p.path === '/' ? '/' : p.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.prioridad}</priority>
  </url>`).join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)

// Nota: en github.io este robots.txt queda en /vue-clinica/robots.txt.
// Google solo lee el de la raíz del dominio; con dominio propio sí funcionará.
// Mientras tanto, envía el sitemap desde Google Search Console.
writeFileSync(join(dist, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`)

console.log(`✓ postbuild: ${paginas.length} páginas, 404.html, sitemap.xml y robots.txt generados`)

// ============================================================
//  Modo sin conexión: genera dist/sw.js (service worker)
//  - Guarda toda la web (páginas, estilos, fuentes e imágenes)
//    la primera vez que alguien la visita.
//  - Si no hay internet, la web sigue abriendo con lo guardado.
//  - Cada build cambia la versión, así los visitantes reciben
//    siempre la última versión cuando vuelven a tener conexión.
// ============================================================
const baseUrl = new URL(SITE.url + '/').pathname // p. ej. /vue-clinica/
const OMITIR = [/\.woff$/, /^og-image\.jpg$/, /^sitemap\.xml$/, /^robots\.txt$/, /^sw\.js$/, /\.map$/]

function listar(dir, rel = '') {
  return readdirSync(dir).flatMap(n => {
    const abs = join(dir, n)
    const r = rel ? `${rel}/${n}` : n
    return statSync(abs).isDirectory() ? listar(abs, r) : [r]
  })
}

const archivos = listar(dist).filter(f => !OMITIR.some(re => re.test(f))).sort()
const huella = createHash('sha1')
for (const f of archivos) huella.update(f).update(readFileSync(join(dist, f)))
const version = huella.digest('hex').slice(0, 10)
const precache = [baseUrl, ...archivos.filter(f => f !== 'index.html').map(f => baseUrl + f)]

writeFileSync(join(dist, 'sw.js'), `// Generado por scripts/postbuild.mjs. No editar a mano.
const VERSION = '${version}'
const BASE = '${baseUrl}'
const CACHE = 'clinica-' + VERSION
const CACHE_EXTRA = 'clinica-extra' // imágenes externas (p. ej. del blog) vistas con conexión
const ARCHIVOS = ${JSON.stringify(precache)}

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('clinica-') && k !== CACHE && k !== CACHE_EXTRA).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

// /contacto -> /contacto.html (así están guardadas las páginas)
function paginaGuardada(url) {
  let p = url.pathname
  if (p === BASE || p === BASE.slice(0, -1)) return BASE
  if (p.endsWith('/')) p = p.slice(0, -1)
  return p.endsWith('.html') ? p : p + '.html'
}

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)

  // Páginas: primero internet (contenido al día); sin conexión, la copia guardada
  if (req.mode === 'navigate' && url.origin === location.origin) {
    e.respondWith(
      fetch(req).catch(async () =>
        (await caches.match(paginaGuardada(url))) ||
        (await caches.match(BASE)) ||
        Response.error(),
      ),
    )
    return
  }

  // Archivos de la propia web: primero lo guardado (instantáneo)
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)))
    return
  }

  // Imágenes externas: se guardan al verlas, para mostrarlas luego sin internet
  if (req.destination === 'image') {
    e.respondWith(
      caches.open(CACHE_EXTRA).then(async (c) => {
        const guardada = await c.match(req)
        const red = fetch(req).then((r) => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r }).catch(() => guardada)
        return guardada || red
      }),
    )
  }
  // Lo demás (Google Sheets, WhatsApp, mapas...) va directo a internet;
  // sin conexión el blog muestra la copia guardada en el build.
})
`)

console.log(`✓ postbuild: sw.js (modo sin conexión) con ${precache.length} archivos · versión ${version}`)

