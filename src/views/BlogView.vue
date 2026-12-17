<template>
  <main class="blog-page">

    <!-- ===== HERO ===== -->
    <section class="hero-blog">
      <div class="hero-blog__inner">
        <div class="hero-blog__content">
          <span class="hero-blog__badge">
            <i class="bi bi-journal-medical" aria-hidden="true"></i> Blog de salud dental
          </span>
          <h1>Consejos de especialistas para cuidar tu sonrisa</h1>
          <p>
            Guías claras y prácticas de nuestro equipo para que tú y tu familia
            tomen mejores decisiones sobre su salud bucal.
          </p>

          <form class="hero-blog__search" role="search" @submit.prevent="irAResultados">
            <i class="bi bi-search" aria-hidden="true"></i>
            <label for="buscar-blog" class="sr-only">Buscar artículos</label>
            <input
              id="buscar-blog"
              v-model="busqueda"
              type="search"
              placeholder="Busca un tema: caries, ortodoncia, niños…"
              autocomplete="off"
            />
            <button v-if="busqueda" type="button" class="hero-blog__clear" aria-label="Borrar búsqueda" @click="busqueda = ''">
              <i class="bi bi-x-lg" aria-hidden="true"></i>
            </button>
          </form>

          <ul class="hero-blog__stats">
            <li><strong>{{ articulos.length }}</strong> artículos</li>
            <li><strong>{{ categorias.length }}</strong> temas</li>
            <li><i class="bi bi-patch-check-fill" aria-hidden="true"></i> Escrito por odontólogos</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ===== DESTACADO ===== -->
    <section v-if="mostrarDestacado" class="destacado">
      <div class="container destacado__inner">
        <RouterLink :to="`/blog/${destacado.slug}`" class="destacado__img" aria-hidden="true" tabindex="-1">
          <div class="photobooth">
            <div class="photobooth__frame">
              <img :src="destacado.imagen" alt="" />
            </div>
            <div class="photobooth__caption">
              <i class="bi bi-star-fill" aria-hidden="true"></i> Lo más reciente
            </div>
          </div>
        </RouterLink>

        <div class="destacado__content">
          <span class="tag-pill">
            <img src="@/assets/images/diente-icono.webp" alt="" aria-hidden="true" class="tag-pill__icon" />
            Artículo destacado
          </span>
          <div class="destacado__cats">
            <span v-for="cat in destacado.categorias" :key="cat">{{ cat }}</span>
          </div>
          <h2>
            <RouterLink :to="`/blog/${destacado.slug}`">{{ destacado.titulo }}</RouterLink>
          </h2>
          <p>{{ destacado.resumen }}</p>
          <div class="destacado__meta">
            <span><i class="bi bi-person-circle" aria-hidden="true"></i> {{ destacado.autor }}</span>
            <span><i class="bi bi-calendar3" aria-hidden="true"></i> {{ destacado.fecha }}</span>
            <span><i class="bi bi-clock" aria-hidden="true"></i> {{ destacado.tiempo_lectura }} de lectura</span>
          </div>
          <RouterLink :to="`/blog/${destacado.slug}`" class="destacado__btn">
            Leer artículo <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ===== LISTADO ===== -->
    <section id="articulos" class="listado">
      <div class="container">
        <div class="listado__header">
          <span class="tag-pill">
            <img src="@/assets/images/diente-icono.webp" alt="" aria-hidden="true" class="tag-pill__icon" />
            Explora por tema
          </span>
          <h2>{{ tituloListado }}</h2>
        </div>

        <div class="listado__cats" role="group" aria-label="Filtrar por tema">
          <button
            type="button"
            class="chip"
            :class="{ 'chip--active': categoriaActiva === 'Todos' }"
            :aria-pressed="categoriaActiva === 'Todos'"
            @click="categoriaActiva = 'Todos'"
          >
            Todos
          </button>
          <button
            v-for="cat in categorias"
            :key="cat"
            type="button"
            class="chip"
            :class="{ 'chip--active': categoriaActiva === cat }"
            :aria-pressed="categoriaActiva === cat"
            @click="categoriaActiva = cat"
          >
            {{ cat }}
          </button>
        </div>

        <p class="listado__count" aria-live="polite">
          {{ articulosFiltrados.length }} artículo{{ articulosFiltrados.length !== 1 ? 's' : '' }}
          <template v-if="busqueda"> para “{{ busqueda }}”</template>
        </p>

        <div v-if="articulosFiltrados.length" class="listado__grid">
          <BlogCard v-for="a in visibles" :key="a.slug" :articulo="a" />
        </div>

        <div v-if="articulosFiltrados.length > visibles.length" class="listado__more">
          <button type="button" class="listado__more-btn" @click="limite += POR_PAGINA">
            Ver más artículos <i class="bi bi-arrow-down" aria-hidden="true"></i>
          </button>
        </div>

        <div v-else class="listado__empty">
          <img src="@/assets/images/icono-diente.webp" alt="" aria-hidden="true" />
          <h3>No encontramos artículos sobre eso</h3>
          <p>Prueba con otra palabra o escríbenos tu duda: te respondemos por WhatsApp.</p>
          <button type="button" class="chip chip--active" @click="resetFiltros">Ver todos los artículos</button>
        </div>
      </div>
    </section>

    <!-- ===== CTA ===== -->
    <section class="blog-cta">
      <div class="container">
        <div class="blog-cta__box">
          <div class="blog-cta__text">
            <h2>¿Tienes una duda que no está aquí?</h2>
            <p>Cuéntanos qué te preocupa y un especialista te orienta antes de tu cita.</p>
          </div>
          <a :href="whatsappUrl" target="_blank" rel="noopener" class="btn-cta">
            <i class="bi bi-whatsapp" aria-hidden="true"></i> {{ CTA_TEXTO }}
          </a>
        </div>
      </div>
    </section>

  </main>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { articulos } from '../data/blog.js'
import { waLink, CTA_TEXTO } from '@/config/site.js'
import BlogCard from '@/components/blog/BlogCard.vue'

const whatsappUrl = waLink('Hola, leí su blog y tengo una consulta.')
const busqueda = ref('')
const route = useRoute()
const categoriaActiva = ref(route.query.tema || 'Todos')
// Permite enlazar a un tema: /blog?tema=Niños
watch(() => route.query.tema, t => { categoriaActiva.value = t || 'Todos' })

const destacado = articulos[0]

const categorias = computed(() => {
  const cats = new Set()
  articulos.forEach(a => a.categorias.forEach(c => cats.add(c)))
  return [...cats].sort((a, b) => a.localeCompare(b, 'es'))
})

const filtrando = computed(() => busqueda.value.trim() !== '' || categoriaActiva.value !== 'Todos')
const mostrarDestacado = computed(() => !filtrando.value)

const normalizar = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

const articulosFiltrados = computed(() => {
  const q = normalizar(busqueda.value.trim())
  return articulos.filter(a => {
    if (mostrarDestacado.value && a.slug === destacado.slug) return false
    const texto = normalizar(`${a.titulo} ${a.resumen} ${a.categorias.join(' ')}`)
    const okBusqueda = q === '' || texto.includes(q)
    const okCategoria = categoriaActiva.value === 'Todos' || a.categorias.includes(categoriaActiva.value)
    return okBusqueda && okCategoria
  })
})

const POR_PAGINA = 6
const limite = ref(POR_PAGINA)
const visibles = computed(() => articulosFiltrados.value.slice(0, limite.value))
watch([busqueda, categoriaActiva], () => { limite.value = POR_PAGINA })

const tituloListado = computed(() => {
  if (categoriaActiva.value !== 'Todos') return categoriaActiva.value
  if (busqueda.value.trim()) return 'Resultados de búsqueda'
  return 'Más artículos para ti'
})

function irAResultados() {
  document.getElementById('articulos')?.scrollIntoView({ behavior: 'smooth' })
}

function resetFiltros() {
  busqueda.value = ''
  categoriaActiva.value = 'Todos'
}
</script>

<style scoped>
.sr-only {
  position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
}

/* ===== HERO (mismo estilo que Nosotros) ===== */
.hero-blog {
  background: linear-gradient(135deg, #0d3560 0%, #134e86 50%, #8ec5ff 100%);
  overflow: hidden;
  min-height: 60vh;
  display: flex;
  align-items: center;
  margin-top: calc(-1 * var(--navbar-height));
  padding: calc(var(--navbar-height) + 3rem) 0 4rem;
  position: relative;
}

.hero-blog::after {
  content: '';
  position: absolute;
  right: -120px;
  top: 50%;
  width: 520px;
  height: 520px;
  transform: translateY(-50%);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  pointer-events: none;
}

.hero-blog__inner {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 4rem;
  position: relative;
  z-index: 1;
}

.hero-blog__content {
  max-width: 640px;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.hero-blog__badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #80e89b;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  font-size: var(--text-badge);
}

.hero-blog h1 {
  font-weight: 900;
  color: #fff;
  line-height: 1.1;
  letter-spacing: -0.5px;
  font-size: var(--text-hero-title);
}

.hero-blog__content > p {
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.8;
  font-size: var(--text-body-lg);
}

.hero-blog__search {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: #fff;
  border-radius: 999px;
  padding: 0.4rem 0.6rem 0.4rem 1.4rem;
  box-shadow: 0 12px 30px rgba(13, 53, 96, 0.25);
  margin-top: 0.5rem;
  max-width: 560px;
}

.hero-blog__search > i { color: #134e86; font-size: 1.05rem; }

.hero-blog__search input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 1rem;
  color: #1f2937;
  padding: 0.65rem 0;
  min-width: 0;
}

.hero-blog__search input::-webkit-search-cancel-button { display: none; }

.hero-blog__clear {
  background: #f1f5f9;
  color: #134e86;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-blog__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.92rem;
  margin-top: 0.25rem;
}

.hero-blog__stats strong { color: #80e89b; font-weight: 900; font-size: 1.05rem; }
.hero-blog__stats i { color: #80e89b; }

/* ===== PÍLDORA DE SECCIÓN (igual que Nosotros) ===== */
.tag-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #eae6e3;
  color: #134e86;
  font-weight: 700;
  padding: 0.3rem 0.9rem;
  border-radius: 999px;
  font-size: var(--text-badge);
}

.tag-pill__icon { width: 22px; height: auto; }

/* ===== DESTACADO ===== */
.destacado {
  background: #fff;
  padding: 6rem 0 5rem;
}

.destacado__inner {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 5rem;
  align-items: center;
}

.destacado__img { display: block; text-decoration: none; }

.photobooth {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  padding: 14px 14px 0;
  transform: rotate(-1.5deg);
  transition: transform 0.4s ease;
}

.destacado__img:hover .photobooth { transform: rotate(0deg) translateY(-4px); }

.photobooth__frame {
  border-radius: 8px;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: #e8f1fb;
}

.photobooth__frame img { width: 100%; height: 100%; object-fit: cover; }

.photobooth__caption {
  text-align: center;
  padding: 0.9rem 0 1rem;
  color: #134e86;
  font-weight: 800;
  font-size: 0.95rem;
}

.photobooth__caption i { color: #f5b301; margin-right: 4px; }

.destacado__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.destacado__cats { display: flex; flex-wrap: wrap; gap: 0.4rem; }

.destacado__cats span {
  font-size: 0.78rem;
  font-weight: 800;
  color: #134e86;
  background: #e8f1fb;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
}

.destacado h2 {
  font-weight: 900;
  color: #134e86;
  line-height: 1.15;
  letter-spacing: -0.5px;
  font-size: var(--text-section-title);
}

.destacado h2 a { color: inherit; text-decoration: none; }
.destacado h2 a:hover { text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 3px; text-decoration-color: #80e89b; }

.destacado__content > p {
  color: #4b5563;
  line-height: 1.8;
  font-size: var(--text-body-lg);
}

.destacado__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  font-size: 0.9rem;
  color: #4b5563;
  font-weight: 600;
}

.destacado__meta i { color: #134e86; margin-right: 4px; }

.destacado__btn {
  margin-top: 0.5rem;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #134e86;
  color: #fff;
  font-weight: 800;
  padding: 0.85rem 1.75rem;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.2s, transform 0.2s;
}

.destacado__btn:hover { background: #0d3560; transform: translateY(-2px); }

/* ===== LISTADO ===== */
.listado {
  background: #fffbf2;
  padding: 5rem 0 6rem;
}

.listado__header {
  text-align: center;
  margin-bottom: 1.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.listado__header h2 {
  font-weight: 900;
  color: #134e86;
  letter-spacing: -0.5px;
  font-size: var(--text-section-title);
}

.listado__cats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
}

.chip {
  background: #fff;
  border: 1.5px solid #e2dcd2;
  color: #134e86;
  font-weight: 700;
  font-size: 0.9rem;
  padding: 0.5rem 1.15rem;
  border-radius: 999px;
  transition: all 0.2s;
}

.chip:hover { border-color: #134e86; }

.chip--active,
.chip--active:hover {
  background: #134e86;
  border-color: #134e86;
  color: #fff;
}

.listado__count {
  text-align: center;
  color: #5b6472;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 2rem;
}

.listado__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.listado__more { text-align: center; margin-top: 2.5rem; }
.listado__more-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #134e86;
  color: #fff;
  font-weight: 800;
  font-size: 1rem;
  padding: 0.85rem 1.75rem;
  border-radius: 999px;
  transition: background 0.2s, transform 0.2s;
}
.listado__more-btn:hover { background: #0d3560; transform: translateY(-2px); }

.listado__empty {
  text-align: center;
  background: #fff;
  border-radius: 24px;
  padding: 3rem 2rem;
  max-width: 560px;
  margin: 0 auto;
  border: 1px solid #ece7df;
}

.listado__empty img { width: 110px; margin: 0 auto 1rem; }
.listado__empty h3 { color: #134e86; font-weight: 900; font-size: 1.35rem; margin-bottom: 0.5rem; }
.listado__empty p { color: #4b5563; margin-bottom: 1.25rem; }

/* ===== CTA (igual que el bloque del inicio) ===== */
.blog-cta {
  background: #fffbf2;
  padding: 0 0 6rem;
}

.blog-cta__box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 2.25rem 2.75rem;
  border-radius: 24px;
  background: linear-gradient(135deg, #1f568f, #134e86);
  box-shadow: 0 12px 30px rgba(19, 78, 134, 0.15);
}

.blog-cta__text h2 {
  color: #fff;
  font-weight: 900;
  font-size: 1.6rem;
  line-height: 1.2;
  margin-bottom: 0.35rem;
}

.blog-cta__text p { color: rgba(255, 255, 255, 0.9); line-height: 1.6; }
.blog-cta .btn-cta { flex-shrink: 0; }

/* ===== RESPONSIVE ===== */
@media (max-width: 1100px) {
  .listado__grid { grid-template-columns: repeat(2, 1fr); }
  .destacado__inner { gap: 3rem; }
}

@media (max-width: 900px) {
  .destacado__inner { grid-template-columns: 1fr; }
  .blog-cta__box { flex-direction: column; text-align: center; }
}

@media (max-width: 768px) {
  .hero-blog__inner { padding: 0 1.5rem; }
  .hero-blog { min-height: auto; padding-bottom: 3rem; }
  .hero-blog h1 { font-size: 2.2rem; }
  .destacado { padding: 3.5rem 0; }
  .listado { padding: 3.5rem 0 4rem; }
  .listado__grid { grid-template-columns: 1fr; gap: 1.5rem; }
  .listado__cats { justify-content: flex-start; flex-wrap: nowrap; overflow-x: auto; padding-bottom: 0.5rem; margin-inline: -1rem; padding-inline: 1rem; scrollbar-width: none; }
  .listado__cats::-webkit-scrollbar { display: none; }
  .chip { white-space: nowrap; }
  .blog-cta__box { padding: 2rem 1.5rem; }
  .blog-cta .btn-cta { width: 100%; }
  .photobooth { transform: none; }
}
</style>
