<template>
  <main v-if="articulo" class="post">

    <!-- Barra de progreso de lectura -->
    <div class="post__progress" aria-hidden="true">
      <span :style="{ transform: `scaleX(${progreso})` }"></span>
    </div>

    <!-- ===== HERO ===== -->
    <section class="post-hero">
      <div class="post-hero__inner">
        <nav class="post-hero__crumbs" aria-label="Ruta de navegación">
          <RouterLink to="/">Inicio</RouterLink>
          <i class="bi bi-chevron-right" aria-hidden="true"></i>
          <RouterLink to="/blog">Blog</RouterLink>
          <i class="bi bi-chevron-right" aria-hidden="true"></i>
          <span aria-current="page">{{ articulo.categorias[0] }}</span>
        </nav>

        <div class="post-hero__cats">
          <span v-for="cat in articulo.categorias" :key="cat">{{ cat }}</span>
        </div>

        <h1>{{ articulo.titulo }}</h1>

        <div class="post-hero__meta">
          <span class="post-hero__autor">
            <span class="avatar" aria-hidden="true">{{ iniciales }}</span>
            <span>
              <strong>{{ articulo.autor }}</strong>
              <small>Clínica Dental San Martín de Porres</small>
            </span>
          </span>
          <span><i class="bi bi-calendar3" aria-hidden="true"></i> {{ articulo.fecha }}</span>
          <span><i class="bi bi-clock" aria-hidden="true"></i> {{ articulo.tiempo_lectura }} de lectura</span>
        </div>
      </div>
    </section>

    <!-- ===== IMAGEN (polaroid, como en Nosotros) ===== -->
    <div class="post-cover">
      <div class="post-cover__frame">
        <img :src="articulo.imagen" :alt="articulo.titulo" fetchpriority="high" />
      </div>
    </div>

    <!-- ===== CONTENIDO ===== -->
    <section class="post-body">
      <div class="container post-body__inner">

        <article ref="articleRef" class="post-article">
          <p class="post-article__lead">{{ articulo.resumen }}</p>

          <div class="post-article__content">
            <p v-for="(parrafo, i) in parrafos" :key="i">{{ parrafo }}</p>
          </div>

          <aside class="post-article__note">
            <i class="bi bi-info-circle-fill" aria-hidden="true"></i>
            <p>
              Este artículo es informativo y no reemplaza una consulta. Cada caso es distinto:
              si tienes molestias, agenda una evaluación con nuestros especialistas.
            </p>
          </aside>

          <div class="post-article__tags">
            <span>Temas:</span>
            <RouterLink
              v-for="cat in articulo.categorias"
              :key="cat"
              :to="{ path: '/blog', query: { tema: cat } }"
            >#{{ cat }}</RouterLink>
          </div>

          <!-- CTA dentro del artículo -->
          <div class="post-cta">
            <img src="@/assets/images/diente-agenda.webp" alt="" aria-hidden="true" />
            <div>
              <h2>¿Te identificas con lo que leíste?</h2>
              <p>Agenda una evaluación y resolvemos tus dudas en persona.</p>
            </div>
            <a :href="whatsappUrl" target="_blank" rel="noopener" class="btn-cta">
              <i class="bi bi-whatsapp" aria-hidden="true"></i> {{ CTA_TEXTO }}
            </a>
          </div>
        </article>

        <!-- ===== SIDEBAR ===== -->
        <aside class="post-side">
          <div class="side-card side-card--autor">
            <span class="avatar avatar--lg" aria-hidden="true">{{ iniciales }}</span>
            <div>
              <h3>{{ articulo.autor }}</h3>
              <p>Especialista de la Clínica Dental San Martín de Porres, Huánuco.</p>
            </div>
          </div>

          <div class="side-card side-card--share">
            <h3>Comparte este artículo</h3>
            <div class="share">
              <a :href="shareWhatsapp" target="_blank" rel="noopener" class="share__btn share__btn--wa" aria-label="Compartir por WhatsApp">
                <i class="bi bi-whatsapp" aria-hidden="true"></i>
              </a>
              <a :href="shareFacebook" target="_blank" rel="noopener" class="share__btn share__btn--fb" aria-label="Compartir en Facebook">
                <i class="bi bi-facebook" aria-hidden="true"></i>
              </a>
              <button type="button" class="share__btn share__btn--link" :aria-label="copiado ? 'Enlace copiado' : 'Copiar enlace'" @click="copiarEnlace">
                <i class="bi" :class="copiado ? 'bi-check-lg' : 'bi-link-45deg'" aria-hidden="true"></i>
              </button>
              <span v-if="copiado" class="share__ok" role="status">¡Enlace copiado!</span>
            </div>
          </div>

          <div class="side-card side-card--cta">
            <img src="@/assets/images/diente-sonrisa.webp" alt="" aria-hidden="true" />
            <h3>Tu primera evaluación empieza con un mensaje</h3>
            <p>{{ SITE.horarios.map(h => `${h.dias}: ${h.horas}`).join(' · ') }}</p>
            <a :href="whatsappUrl" target="_blank" rel="noopener" class="btn-cta">
              <i class="bi bi-whatsapp" aria-hidden="true"></i> {{ CTA_TEXTO }}
            </a>
          </div>
        </aside>

      </div>
    </section>

    <!-- ===== SIGUE LEYENDO ===== -->
    <section class="post-more">
      <div class="container">
        <div class="post-more__header">
          <span class="tag-pill">
            <img src="@/assets/images/diente-icono.webp" alt="" aria-hidden="true" class="tag-pill__icon" />
            Sigue aprendiendo
          </span>
          <h2>Artículos relacionados</h2>
        </div>
        <div class="post-more__grid">
          <BlogCard v-for="r in relacionados" :key="r.slug" :articulo="r" />
        </div>
        <div class="post-more__all">
          <RouterLink to="/blog" class="post-more__link">
            Ver todos los artículos <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </RouterLink>
        </div>
      </div>
    </section>

  </main>

  <!-- Artículo inexistente -->
  <main v-else class="post-404">
    <div class="container">
      <img src="@/assets/images/icono-diente.webp" alt="" aria-hidden="true" />
      <h1>Artículo no encontrado</h1>
      <p>El artículo que buscas no existe o fue movido.</p>
      <RouterLink to="/blog" class="post-404__btn">Ver todos los artículos</RouterLink>
    </div>
  </main>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { articulos } from '../data/blog.js'
import { SITE, waLink, CTA_TEXTO } from '@/config/site.js'
import BlogCard from '@/components/blog/BlogCard.vue'

const route = useRoute()

const articulo = computed(() => articulos.find(a => a.slug === route.params.slug))

const whatsappUrl = computed(() =>
  waLink(`Hola, leí el artículo "${articulo.value?.titulo ?? ''}" y quisiera agendar una cita.`)
)

const parrafos = computed(() =>
  articulo.value?.contenido.split('\n').map(p => p.trim()).filter(Boolean) ?? []
)

const iniciales = computed(() =>
  (articulo.value?.autor ?? '')
    .replace(/^(Dra?\.)\s*/, '')
    .split(' ')
    .slice(0, 2)
    .map(p => p[0])
    .join('')
)

// Relacionados: primero los que comparten tema; si faltan, completa con los más recientes
const relacionados = computed(() => {
  if (!articulo.value) return []
  const otros = articulos.filter(a => a.slug !== articulo.value.slug)
  const afines = otros.filter(a => a.categorias.some(c => articulo.value.categorias.includes(c)))
  const resto = otros.filter(a => !afines.includes(a))
  return [...afines, ...resto].slice(0, 3)
})

// Compartir
const urlArticulo = computed(() => `${SITE.url}/blog/${articulo.value?.slug ?? ''}`)
const shareWhatsapp = computed(() =>
  `https://wa.me/?text=${encodeURIComponent(`${articulo.value?.titulo} ${urlArticulo.value}`)}`
)
const shareFacebook = computed(() =>
  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(urlArticulo.value)}`
)
const copiado = ref(false)
async function copiarEnlace() {
  try {
    await navigator.clipboard.writeText(urlArticulo.value)
    copiado.value = true
    setTimeout(() => (copiado.value = false), 2500)
  } catch { /* navegador sin permiso */ }
}

// Progreso de lectura
const articleRef = ref(null)
const progreso = ref(0)
function onScroll() {
  const el = articleRef.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const total = r.height - window.innerHeight * 0.6
  progreso.value = Math.min(1, Math.max(0, -r.top / Math.max(total, 1)))
}
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
/* ===== PROGRESO ===== */
.post__progress {
  position: fixed;
  top: var(--navbar-height);
  left: 0;
  right: 0;
  height: 4px;
  z-index: 999;
  background: transparent;
}

.post__progress span {
  display: block;
  height: 100%;
  background: #80e89b;
  transform-origin: left;
  transition: transform 0.1s linear;
}

/* ===== HERO ===== */
.post-hero {
  background: linear-gradient(135deg, #0d3560 0%, #134e86 50%, #8ec5ff 100%);
  margin-top: calc(-1 * var(--navbar-height));
  padding: calc(var(--navbar-height) + 3rem) 0 9rem;
}

.post-hero__inner {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.1rem;
}

.post-hero__crumbs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
}

.post-hero__crumbs a { color: #fff; text-decoration: none; }
.post-hero__crumbs a:hover { color: #80e89b; }
.post-hero__crumbs i { font-size: 0.7rem; opacity: 0.7; }

.post-hero__cats { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.45rem; }

.post-hero__cats span {
  color: #80e89b;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  font-size: var(--text-badge);
}

.post-hero__cats span + span::before { content: '·'; margin-right: 0.45rem; color: rgba(255, 255, 255, 0.5); }

.post-hero h1 {
  color: #fff;
  font-weight: 900;
  line-height: 1.12;
  letter-spacing: -0.5px;
  font-size: clamp(2rem, 4.2vw, 3rem);
}

.post-hero__meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem 1.5rem;
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.92rem;
  margin-top: 0.5rem;
}

.post-hero__meta i { color: #80e89b; margin-right: 4px; }

.post-hero__autor {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-align: left;
}

.post-hero__autor strong { display: block; color: #fff; font-weight: 800; }
.post-hero__autor small { display: block; color: rgba(255, 255, 255, 0.8); font-size: 0.8rem; }

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #80e89b;
  color: #134e86;
  font-weight: 900;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar--lg { width: 56px; height: 56px; font-size: 1.05rem; }

/* ===== PORTADA ===== */
.post-cover {
  max-width: 1000px;
  margin: -6.5rem auto 0;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
}

.post-cover__frame {
  background: #fff;
  padding: 14px;
  border-radius: 16px;
  box-shadow: 0 20px 45px rgba(13, 53, 96, 0.22);
}

.post-cover__frame img {
  width: 100%;
  aspect-ratio: 16 / 8;
  object-fit: cover;
  border-radius: 8px;
  background: #e8f1fb;
}

/* ===== CUERPO ===== */
.post-body {
  background: #fff;
  padding: 4rem 0 5rem;
}

.post-body__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 4rem;
  max-width: 1150px;
  align-items: start;
}

.post-article { max-width: 720px; }

.post-article__lead {
  font-size: 1.3rem;
  line-height: 1.7;
  color: #134e86;
  font-weight: 700;
  padding-left: 1.25rem;
  border-left: 4px solid #80e89b;
  margin-bottom: 2rem;
}

.post-article__content p {
  font-size: 1.1rem;
  line-height: 1.9;
  color: #374151;
  margin-bottom: 1.4rem;
}

.post-article__content p:first-child::first-letter {
  float: left;
  font-size: 3.4rem;
  line-height: 0.9;
  font-weight: 900;
  color: #134e86;
  margin: 0.35rem 0.6rem 0 0;
}

.post-article__note {
  display: flex;
  gap: 0.85rem;
  background: #fffbf2;
  border: 1px solid #f0e6d2;
  border-radius: 16px;
  padding: 1.1rem 1.25rem;
  margin: 2.5rem 0 1.75rem;
}

.post-article__note i { color: #134e86; font-size: 1.2rem; margin-top: 2px; }
.post-article__note p { color: #4b5563; font-size: 0.95rem; line-height: 1.65; }

.post-article__tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2.5rem;
}

.post-article__tags span { font-weight: 800; color: #1f2937; margin-right: 0.25rem; }

.post-article__tags a {
  background: #eae6e3;
  color: #134e86;
  font-weight: 700;
  font-size: 0.88rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.2s;
}

.post-article__tags a:hover { background: #dcd6d1; }

.post-cta {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 0.5rem 1.5rem;
  padding: 1.75rem 2rem;
  border-radius: 24px;
  background: linear-gradient(135deg, #1f568f, #134e86);
  box-shadow: 0 12px 30px rgba(19, 78, 134, 0.15);
}

.post-cta img { width: 96px; grid-row: span 2; }
.post-cta h2 { color: #fff; font-weight: 900; font-size: 1.35rem; line-height: 1.2; margin-bottom: 0.25rem; }
.post-cta p { color: rgba(255, 255, 255, 0.9); }
.post-cta .btn-cta { justify-self: start; }

/* ===== SIDEBAR ===== */
.post-side {
  position: sticky;
  top: calc(var(--navbar-height) + 1.5rem);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.side-card {
  background: #fff;
  border: 1px solid #ece7df;
  border-radius: 24px;
  padding: 1.5rem;
  box-shadow: 0 2px 12px rgba(19, 78, 134, 0.06);
}

.side-card h3 { color: #134e86; font-weight: 900; font-size: 1.05rem; line-height: 1.3; }

.side-card--autor { display: flex; gap: 1rem; align-items: center; }
.side-card--autor p { color: #4b5563; font-size: 0.88rem; line-height: 1.5; margin-top: 0.2rem; }
.side-card--autor .avatar { background: #134e86; color: #fff; }

.share { display: flex; align-items: center; flex-wrap: wrap; gap: 0.6rem; margin-top: 0.9rem; }

.share__btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.2rem;
  text-decoration: none;
  transition: transform 0.2s;
}

.share__btn:hover { transform: translateY(-2px); }
.share__btn--wa { background: #15803d; }
.share__btn--fb { background: #1877f2; }
.share__btn--link { background: #eae6e3; color: #134e86; }
.share__ok { font-size: 0.85rem; font-weight: 700; color: #15803d; }

.side-card--cta {
  background: #8ec5ff;
  border: none;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
}

.side-card--cta img { width: 110px; margin-top: -0.25rem; }
.side-card--cta h3 { font-size: 1.15rem; }
.side-card--cta p { color: #0f3a6a; font-size: 0.85rem; line-height: 1.5; }
.side-card--cta .btn-cta { width: 100%; font-size: 0.92rem; padding: 0.8rem 1rem; }

/* ===== SIGUE LEYENDO ===== */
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

.post-more {
  background: #fffbf2;
  padding: 5rem 0 6rem;
}

.post-more__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2.5rem;
}

.post-more__header h2 {
  font-weight: 900;
  color: #134e86;
  letter-spacing: -0.5px;
  font-size: var(--text-section-title);
}

.post-more__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.post-more__all { text-align: center; margin-top: 2.5rem; }

.post-more__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #134e86;
  color: #fff;
  font-weight: 800;
  padding: 0.85rem 1.75rem;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.2s;
}

.post-more__link:hover { background: #0d3560; }

/* ===== 404 ===== */
.post-404 { padding: 5rem 0 6rem; text-align: center; background: #fffbf2; }
.post-404 img { width: 120px; margin: 0 auto 1rem; }
.post-404 h1 { color: #134e86; font-weight: 900; font-size: 2rem; margin-bottom: 0.5rem; }
.post-404 p { color: #4b5563; margin-bottom: 1.5rem; }
.post-404__btn { display: inline-block; background: #134e86; color: #fff; font-weight: 800; padding: 0.8rem 1.6rem; border-radius: 999px; }

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .post-body__inner { grid-template-columns: 1fr; gap: 3rem; }
  .post-article { max-width: none; }
  .post-side { position: static; display: grid; grid-template-columns: 1fr 1fr; }
  .side-card--cta { grid-column: 1 / -1; }
  .post-more__grid { grid-template-columns: repeat(2, 1fr); }
  .post-more__grid > :nth-child(3) { display: none; }
}

@media (max-width: 768px) {
  .post-hero { padding-bottom: 6rem; }
  .post-hero__inner { padding: 0 1.5rem; }
  .post-cover { padding: 0 1rem; margin-top: -4rem; }
  .post-cover__frame { padding: 8px; }
  .post-cover__frame img { aspect-ratio: 16 / 10; }
  .post-body { padding: 2.5rem 0 3.5rem; }
  .post-article__lead { font-size: 1.15rem; }
  .post-article__content p { font-size: 1.05rem; }
  .post-cta { grid-template-columns: 1fr; text-align: center; justify-items: center; padding: 1.75rem 1.25rem; }
  .post-cta img { grid-row: auto; width: 80px; }
  .post-cta .btn-cta { justify-self: stretch; }
  .post-side { grid-template-columns: 1fr; }
  .post-more { padding: 3.5rem 0 4rem; }
  .post-more__grid { grid-template-columns: 1fr; }
  .post-more__grid > :nth-child(3) { display: flex; }
}
</style>
