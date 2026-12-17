// ============================================================
//  Blog desde Google Sheets
//  Se usa en el navegador (artículos nuevos sin reconstruir la web)
//  y al construir la web (scripts/fetch-blog.mjs) para SEO y sitemap.
//  JavaScript puro, sin dependencias, para que funcione en ambos lados.
// ============================================================

export const SHEET_ID = '1iABKdij3vJRLEqwBk0-E9sprohw-oF2gnVJfojF5aqk'
export const SHEET_TAB = 'Articulos'
export const SHEET_CSV_URL =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(SHEET_TAB)}`

const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio',
  'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

/** CSV → filas (soporta comillas, comas y saltos de línea dentro de una celda) */
export function parseCSV(texto) {
  const filas = []
  let fila = []
  let campo = ''
  let enComillas = false
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i]
    if (enComillas) {
      if (c === '"') {
        if (texto[i + 1] === '"') { campo += '"'; i++ } else enComillas = false
      } else campo += c
    } else if (c === '"') enComillas = true
    else if (c === ',') { fila.push(campo); campo = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i++
      fila.push(campo); filas.push(fila); fila = []; campo = ''
    } else campo += c
  }
  if (campo !== '' || fila.length) { fila.push(campo); filas.push(fila) }
  return filas
}

export function slugify(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

/** Acepta dd/mm/aaaa, aaaa-mm-dd o "15 Marzo 2024" → Date (o null) */
function parseFecha(valor) {
  const v = (valor || '').trim()
  let m = v.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/)
  if (m) return new Date(+m[3], +m[2] - 1, +m[1])
  m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)
  if (m) return new Date(+m[1], +m[2] - 1, +m[3])
  m = v.match(/^(\d{1,2})\s+([A-Za-zÁÉÍÓÚáéíóú]+)\s+(\d{4})$/)
  if (m) {
    const mes = MESES.findIndex(x => x.toLowerCase() === m[2].toLowerCase())
    if (mes >= 0) return new Date(+m[3], mes, +m[1])
  }
  return null
}

/** Enlace de Google Drive → enlace directo de imagen */
export function imagenDirecta(url) {
  const u = (url || '').trim()
  if (!u) return ''
  const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/)
  if (m) return `https://lh3.googleusercontent.com/d/${m[1]}=w1200`
  return u
}

function autorId(nombre) {
  const n = (nombre || '').toLowerCase()
  if (n.includes('lincol') || n.includes('poma')) return 'lincol'
  return 'deysi'
}

const IMAGEN_POR_DEFECTO =
  'https://images.pexels.com/photos/5355705/pexels-photo-5355705.jpeg?auto=compress&cs=tinysrgb&w=800'

/** Fecha de hoy en Perú como aaaa-mm-dd (para los artículos programados) */
function hoyEnPeru() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' }).format(new Date())
}

/**
 * Filas de la hoja → artículos publicados, del más reciente al más antiguo.
 * Publicar = "Sí": se publica ya. "Programar": se publica cuando llega su Fecha.
 */
export function filasAArticulos(filas, hoy = hoyEnPeru()) {
  if (!filas.length) return []
  const cab = filas[0].map(h => h.trim().toLowerCase())
  const col = nombre => cab.findIndex(h => h.startsWith(nombre))
  const idx = {
    publicar: col('publicar'), titulo: col('título') >= 0 ? col('título') : col('titulo'),
    resumen: col('resumen'), contenido: col('contenido'), temas: col('temas'),
    autor: col('autor'), imagen: col('imagen'), fecha: col('fecha'), slug: col('dirección') >= 0 ? col('dirección') : col('direccion'),
  }
  const get = (f, k) => (idx[k] >= 0 ? (f[idx[k]] || '').trim() : '')
  const usados = new Set()

  return filas.slice(1)
    .filter(f => get(f, 'titulo') && get(f, 'contenido'))
    .filter(f => {
      const estado = get(f, 'publicar').toLowerCase()
      if (/^s[ií]$/.test(estado)) return true
      if (estado.startsWith('program')) {
        const d = parseFecha(get(f, 'fecha'))
        if (!d) return false
        const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
        return iso <= hoy
      }
      return false
    })
    .map(f => {
      const titulo = get(f, 'titulo')
      let slug = get(f, 'slug') || slugify(titulo)
      while (usados.has(slug)) slug += '-2'
      usados.add(slug)
      const contenido = get(f, 'contenido')
      const fechaD = parseFecha(get(f, 'fecha')) || new Date()
      const palabras = contenido.split(/\s+/).filter(Boolean).length
      const autor = get(f, 'autor') || 'Dra. Deysi Solorzano'
      return {
        slug,
        titulo,
        resumen: get(f, 'resumen') || contenido.slice(0, 150) + '…',
        contenido,
        imagen: imagenDirecta(get(f, 'imagen')) || IMAGEN_POR_DEFECTO,
        autor,
        autorId: autorId(autor),
        fecha: `${fechaD.getDate()} ${MESES[fechaD.getMonth()]} ${fechaD.getFullYear()}`,
        fechaISO: `${fechaD.getFullYear()}-${String(fechaD.getMonth() + 1).padStart(2, '0')}-${String(fechaD.getDate()).padStart(2, '0')}`,
        tiempo_lectura: `${Math.max(1, Math.round(palabras / 200))} min`,
        categorias: get(f, 'temas').split(',').map(t => t.trim()).filter(Boolean),
      }
    })
    .sort((a, b) => b.fechaISO.localeCompare(a.fechaISO))
}

/** Descarga y convierte la hoja. Lanza error si falla. */
export async function cargarArticulosDeLaHoja(fetchFn = fetch) {
  const r = await fetchFn(`${SHEET_CSV_URL}&t=${Date.now()}`)
  if (!r.ok) throw new Error(`Google Sheets respondió ${r.status}`)
  const texto = await r.text()
  if (/^\s*</.test(texto)) throw new Error('La hoja no es pública o no existe')
  return filasAArticulos(parseCSV(texto))
}
