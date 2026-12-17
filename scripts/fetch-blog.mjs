// ============================================================
//  Antes de construir: descarga los artículos de Google Sheets
//  y los guarda en src/data/blog.generated.js
//  (así cada artículo tiene su página con título y descripción
//  para Google, y entra en el sitemap).
//  Si Google no responde, se usa la última copia guardada.
// ============================================================
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cargarArticulosDeLaHoja } from '../src/data/blogSheet.js'

const destino = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'blog.generated.js')

try {
  const articulos = await cargarArticulosDeLaHoja()
  if (!articulos.length) throw new Error('la hoja no tiene artículos publicados')
  writeFileSync(
    destino,
    '// Generado automáticamente desde Google Sheets por scripts/fetch-blog.mjs. No editar a mano.\n' +
    `export const articulosBase = ${JSON.stringify(articulos, null, 2)}\n`,
  )
  console.log(`✓ blog: ${articulos.length} artículos descargados de Google Sheets`)
} catch (e) {
  console.warn(`⚠ blog: no se pudo leer Google Sheets (${e.message}). Se usa la copia guardada.`)
}
