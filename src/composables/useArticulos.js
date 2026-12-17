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
      .then(lista => { if (lista.length) articulos.value = lista })
      .catch(e => console.warn('Blog: se muestra la copia guardada.', e.message))
      .finally(() => { actualizado.value = true })
  }
  return { articulos, actualizado, listo: pedido }
}
