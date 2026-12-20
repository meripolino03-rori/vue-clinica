import { ref } from 'vue'
import { articulosBase } from '@/data/blog.generated.js'
import { cargarArticulosDeLaHoja } from '@/data/blogSheet.js'

// Lista compartida por todas las páginas. Empieza con la copia guardada
// (se ve al instante) y se actualiza con la hoja de Google en segundo plano.
const articulos = ref(articulosBase)
const actualizado = ref(false)
let pedido = null

export function useArticulos() {
  if (!pedido) {
    pedido = cargarArticulosDeLaHoja()
      .then(lista => {
        if (!lista.length) return
        // Si la imagen no cambió, se mantiene la copia guardada en la web
        // (carga más rápido y funciona sin internet)
        const locales = new Map(articulosBase.filter(a => a.imagenOriginal).map(a => [a.imagenOriginal, a.imagen]))
        articulos.value = lista.map(a => (locales.has(a.imagen) ? { ...a, imagen: locales.get(a.imagen) } : a))
      })
      .catch(e => console.warn('Blog: se muestra la copia guardada.', e.message))
      .finally(() => { actualizado.value = true })
  }
  return { articulos, actualizado, listo: pedido }
}
