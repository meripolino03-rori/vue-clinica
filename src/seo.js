import { SITE } from './config/site.js'
import { articulos } from './data/blog.js'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Devuelve { title, description, image } para una ruta */
export function seoFor(to) {
  let title = to.meta?.title || SITE.nombre
  let description = to.meta?.description || SITE.descripcion
  let image = `${SITE.url}/og-image.jpg`

  if (to.name === 'blog-detail') {
    const art = articulos.find(a => a.slug === to.params.slug)
    if (art) {
      title = `${art.titulo} | San Martín de Porres`
      description = art.resumen
      image = art.imagen
    }
  }
  return { title, description, image }
}

/** Para un artículo cargado después (por ejemplo, recién publicado en la hoja) */
export function setArticuloSeo(art, path) {
  const title = `${art.titulo} | San Martín de Porres`
  document.title = title
  setMeta('name', 'description', art.resumen)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', art.resumen)
  setMeta('property', 'og:image', art.imagen)
  setMeta('property', 'og:url', SITE.url + path)
  setCanonical(SITE.url + path)
}

export function applySeo(to) {
  const { title, description, image } = seoFor(to)
  const url = SITE.url + (to.path === '/' ? '/' : to.path)

  document.title = title
  setMeta('name', 'description', description)
  setMeta('name', 'robots', to.meta?.noindex ? 'noindex, follow' : 'index, follow')
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:image', image)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)
  setCanonical(url)
}
