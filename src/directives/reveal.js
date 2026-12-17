// ============================================================
//  Scroll Reveal
//  - Directiva v-reveal (opcional: v-reveal="150" = retraso en ms)
//  - autoReveal(): aplica el efecto a títulos y tarjetas de cualquier página
//  Usa IntersectionObserver (no escucha el scroll → no afecta el rendimiento)
// ============================================================

const reduce = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

let observer = null
function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer
  observer = new IntersectionObserver(
    entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target
        el.classList.add('is-revealed')
        observer.unobserve(el)
        // Al terminar, se limpia para que los hover propios del elemento funcionen normal
        const delay = parseFloat(el.style.getPropertyValue('--reveal-delay')) || 0
        setTimeout(() => {
          el.classList.remove('is-revealed')
          el.removeAttribute('data-reveal')
          el.style.removeProperty('--reveal-delay')
          el.dataset.revealed = ''
        }, 800 + delay)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )
  return observer
}

function prepare(el, delay = 0) {
  if (el.dataset.reveal !== undefined || el.dataset.revealed !== undefined) return
  el.dataset.reveal = ''
  if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)
  const io = getObserver()
  if (!io || reduce()) { el.removeAttribute('data-reveal'); el.dataset.revealed = ''; return }
  io.observe(el)
}

export const vReveal = {
  mounted(el, binding) { prepare(el, Number(binding.value) || 0) },
}

// Elementos que se revelan automáticamente en todas las páginas
// (la portada .hero tiene su propia animación de entrada)
const SELECTORES = [
  'main section:not(.hero) h2',
  'main section:not(.hero) .container > p',
  '.scard', '.proceso__card', '.cta-proceso', '.faq__item', '.faq__image',
  '.mv__card', '.doctor', '.valor__item', '.quienes__img', '.quienes__content',
  '.bcard', '.info__item', '.contacto__mapa', '.formulario__form',
  '.adults-diseases__item', '.adults-treatments__card', '.adults-cta__inner',
  '.trat__card', '.cta-inf__inner', '.detail-article', '.detail-sidebar > *',
]

export function autoReveal(root = document) {
  // Escalonado: los hermanos aparecen uno tras otro
  const vistos = new Map()
  root.querySelectorAll(SELECTORES.join(',')).forEach(el => {
    const padre = el.parentElement
    const i = vistos.get(padre) ?? 0
    vistos.set(padre, i + 1)
    prepare(el, Math.min(i, 5) * 90)
  })
}
