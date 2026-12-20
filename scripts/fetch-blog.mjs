// ============================================================
//  Antes de construir: descarga los artículos de Google Sheets
//  y los guarda en src/data/blog.generated.js
//  (así cada artículo tiene su página con título y descripción
//  para Google, y entra en el sitemap).
//  También descarga la imagen de cada artículo y la guarda en
//  public/blog-img/, para que cargue rápido y funcione sin internet.
//  Si Google no responde, se usa la última copia guardada.
// ============================================================
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { cargarArticulosDeLaHoja } from '../src/data/blogSheet.js'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const destino = join(raiz, 'src', 'data', 'blog.generated.js')
const carpetaImg = join(raiz, 'public', 'blog-img')

// Ruta base de la web (la misma que usa Vite), p. ej. /vue-clinica/
const base = (readFileSync(join(raiz, 'vite.config.js'), 'utf8').match(/base:\s*['"]([^'"]+)['"]/) || [, '/'])[1]

/** Descarga una imagen externa y devuelve su ruta local, o null si falla */
async function guardarImagen(url) {
  if (!url || !/^https?:\/\//.test(url)) return null
  const ext = (url.split('?')[0].match(/\.(jpe?g|png|webp|gif|avif)$/i) || [, 'jpg'])[1].toLowerCase()
  const nombre = createHash('sha1').update(url).digest('hex').slice(0, 12) + '.' + ext
  const archivo = join(carpetaImg, nombre)
  if (!existsSync(archivo)) {
    const r = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    writeFileSync(archivo, Buffer.from(await r.arrayBuffer()))
  }
  return `${base}blog-img/${nombre}`
}

try {
  const articulos = await cargarArticulosDeLaHoja()
  if (!articulos.length) throw new Error('la hoja no tiene artículos publicados')

  mkdirSync(carpetaImg, { recursive: true })
  let locales = 0
  for (const a of articulos) {
    try {
      const local = await guardarImagen(a.imagen)
      if (local) {
        a.imagenOriginal = a.imagen
        a.imagen = local
        locales++
      }
    } catch (e) {
      console.warn(`⚠ blog: no se pudo guardar la imagen de "${a.titulo}" (${e.message}); se usará el enlace externo.`)
    }
  }

  writeFileSync(
    destino,
    '// Generado automáticamente desde Google Sheets por scripts/fetch-blog.mjs. No editar a mano.\n' +
    `export const articulosBase = ${JSON.stringify(articulos, null, 2)}\n`,
  )
  console.log(`✓ blog: ${articulos.length} artículos descargados de Google Sheets (${locales} imágenes guardadas)`)
} catch (e) {
  console.warn(`⚠ blog: no se pudo leer Google Sheets (${e.message}). Se usa la copia guardada.`)
}
