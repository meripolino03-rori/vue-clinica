<template>
  <main class="blog-detail" v-if="articulo">

    <!-- HERO -->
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
            <img class="avatar" :src="autor.foto" :alt="autor.nombre" />
            <span>
              <strong>{{ autor.nombre }}</strong>
              <small>{{ autor.especialidad }} · {{ autor.cop }}</small>
            </span>
          </span>
          <span><i class="bi bi-calendar3" aria-hidden="true"></i> {{ articulo.fecha }}</span>
          <span><i class="bi bi-clock" aria-hidden="true"></i> {{ articulo.tiempo_lectura }} de lectura</span>
        </div>
      </div>
    </section>

    <!-- CONTENIDO -->
    <section class="detail-body">
      <div class="container detail-body__inner">

        <article class="detail-article">
          <p class="detail-article__resumen">{{ articulo.resumen }}</p>
          <div class="detail-article__content">
            <p v-for="(parrafo, i) in parrafos" :key="i" v-html="parrafo"></p>
          </div>

          <!-- CTA -->
          <div class="detail-cta">
            <p>¿Tienes dudas sobre este tema? Consúltanos sin compromiso.</p>
            <a :href="whatsappUrl" target="_blank" rel="noopener" class="detail-cta__btn">
              <i class="bi bi-whatsapp" aria-hidden="true"></i> {{ CTA_TEXTO }}
            </a>
          </div>
        </article>

        <!-- SIDEBAR -->
        <aside class="detail-sidebar">
          <div class="sidebar-autor">
            <img loading="lazy" decoding="async" :src="autor.foto" :alt="autor.nombreCompleto" />
            <div>
              <h4>{{ autor.nombreCompleto }}</h4>
              <span>{{ autor.especialidad }} · {{ autor.cop }}</span>
            </div>
          </div>

          <div class="sidebar-cats">
            <h4>Categorías</h4>
            <div class="sidebar-cats__list">
              <RouterLink
                v-for="cat in articulo.categorias"
                :key="cat"
                to="/blog"
                class="sidebar-cat"
              >
                <i class="bi bi-tag"></i> {{ cat }}
              </RouterLink>
            </div>
          </div>

          <div class="sidebar-relacionados" v-if="relacionados.length">
            <h4>Artículos relacionados</h4>
            <div class="sidebar-rel__list">
              <RouterLink
                v-for="r in relacionados"
                :key="r.slug"
                :to="'/blog/' + r.slug"
                class="sidebar-rel__item"
              >
                <img loading="lazy" decoding="async" :src="r.imagen" :alt="r.titulo" />
                <div>
                  <p>{{ r.titulo }}</p>
                  <span><i class="bi bi-clock"></i> {{ r.tiempo_lectura }}</span>
                </div>
              </RouterLink>
            </div>
          </div>
        </aside>

      </div>
    </section>

  </main>

  <!-- Artículo nuevo que aún se está cargando desde Google Sheets -->
  <main v-else-if="!actualizado" class="blog-404" aria-busy="true">
    <div class="container">
      <i class="bi bi-hourglass-split"></i>
      <h2>Cargando artículo…</h2>
    </div>
  </main>

  <!-- 404 -->
  <main v-else class="blog-404">
    <div class="container">
      <i class="bi bi-file-earmark-x"></i>
      <h2>Artículo no encontrado</h2>
      <p>El artículo que buscas no existe o fue eliminado.</p>
      <RouterLink to="/blog" class="blog-404__btn">Ver todos los artículos</RouterLink>
    </div>
  </main>
</template>

<script setup>
import { SITE, waLink, CTA_TEXTO } from '@/config/site.js'
import { computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useArticulos } from '@/composables/useArticulos.js'
import { autorDe } from '../data/autores.js'
import { setArticuloSeo } from '@/seo.js'

const { articulos, actualizado } = useArticulos()

const whatsappUrl = waLink('Hola, leí su blog y quisiera agendar una cita.')
const route = useRoute()

const articulo = computed(() =>
  articulos.value.find(a => a.slug === route.params.slug)
)

// Título y descripción también para artículos nuevos que no estaban al construir la web
watch(articulo, a => { if (a) setArticuloSeo(a, route.path) }, { immediate: true })

// Texto de la hoja → párrafos seguros. Se admite **negrita**.
const escapar = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const parrafos = computed(() =>
  (articulo.value?.contenido ?? '')
    .split('\n')
    .map(p => p.trim())
    .filter(p => p.length > 0)
    .map(p => escapar(p).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'))
)

const autor = computed(() => autorDe(articulo.value))

const relacionados = computed(() => {
  if (!articulo.value) return []
  return articulos.value
    .filter(a =>
      a.slug !== articulo.value.slug &&
      a.categorias.some(c => articulo.value.categorias.includes(c))
    )
    .slice(0, 3)
})
</script>

<style scoped>
.blog-detail {
  margin-top: calc(-1 * var(--navbar-height));
  padding-top: var(--navbar-height);
}

/* ===== HERO (degradado como en Nosotros) ===== */
.post-hero {
  background: linear-gradient(135deg, #0d3560 0%, #134e86 50%, #8ec5ff 100%);
  padding: 3.5rem 0 4rem;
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

.post-hero__autor { display: flex; align-items: center; gap: 0.6rem; text-align: left; }
.post-hero__autor strong { display: block; color: #fff; font-weight: 800; }
.post-hero__autor small { display: block; color: rgba(255, 255, 255, 0.85); font-size: 0.8rem; }

.avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  object-position: top;
  border: 2px solid #80e89b;
  background: #80e89b;
  flex-shrink: 0;
}

/* ===== BODY ===== */
.detail-body {
  background: #f8f9fa;
  padding: 4rem 0 6rem;
}

.detail-body__inner {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 3rem;
  align-items: start;
}

/* ===== ARTICLE ===== */
.detail-article {
  background: #fff;
  border-radius: 24px;
  padding: 3rem;
}

.detail-article__resumen {
  font-weight: 700;
  color: #134e86;
  line-height: 1.7;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #eae6e3;
  margin-bottom: 1.5rem;
}

.detail-article__content p {
  color: #4B5563;
  line-height: 1.9;
  margin-bottom: 1.25rem;
}

.detail-cta {
  background: #134e86;
  border-radius: 20px;
  padding: 2rem;
  margin-top: 2.5rem;
  text-align: center;
}

.detail-cta p {
  color: rgba(255,255,255,0.85);
  margin-bottom: 1.25rem;
}

.detail-cta__btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #15803d;
  color: #fff;
  font-weight: 800;
  padding: 0.85rem 1.75rem;
  border-radius: 999px;
  text-decoration: none;
  transition: all 0.2s;
}

.detail-cta__btn:hover {
  background: #116a32;
  transform: translateY(-2px);
}

/* ===== SIDEBAR ===== */
.detail-sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  position: sticky;
  top: calc(var(--navbar-height) + 1rem);
}

.sidebar-autor {
  background: #fff;
  border-radius: 20px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.sidebar-autor img {
  object-position: top;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.sidebar-autor h4 {
  font-weight: 800;
  color: #134e86;
  margin-bottom: 0.2rem;
}

.sidebar-autor span {
  color: #6B7280;
}

.sidebar-cats {
  background: #fff;
  border-radius: 20px;
  padding: 1.5rem;
}

.sidebar-cats h4 {
  font-weight: 800;
  color: #134e86;
  margin-bottom: 1rem;
}

.sidebar-cats__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.sidebar-cat {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #eae6e3;
  color: #134e86;
  font-weight: 600;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  text-decoration: none;
  transition: all 0.2s;
}

.sidebar-cat:hover {
  background: #134e86;
  color: #fff;
}

.sidebar-relacionados {
  background: #fff;
  border-radius: 20px;
  padding: 1.5rem;
}

.sidebar-relacionados h4 {
  font-weight: 800;
  color: #134e86;
  margin-bottom: 1rem;
}

.sidebar-rel__list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.sidebar-rel__item {
  display: flex;
  gap: 0.75rem;
  text-decoration: none;
  align-items: flex-start;
  transition: opacity 0.2s;
}

.sidebar-rel__item:hover { opacity: 0.75; }

.sidebar-rel__item img {
  width: 70px;
  height: 60px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
}

.sidebar-rel__item p {
  font-weight: 600;
  color: #134e86;
  line-height: 1.3;
  margin-bottom: 0.3rem;
}

.sidebar-rel__item span {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #6B7280;
}

/* ===== 404 ===== */
.blog-404 {
  min-height: 60vh;
  display: flex;
  align-items: center;
  text-align: center;
  padding-top: var(--navbar-height);
}

.blog-404 i {
  font-size: 4rem;
  color: #d1d5db;
  display: block;
  margin-bottom: 1rem;
}

.blog-404 h2 {
  font-weight: 900;
  color: #134e86;
  margin-bottom: 0.5rem;
}

.blog-404 p {
  color: #6B7280;
  margin-bottom: 1.5rem;
}

.blog-404__btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #134e86;
  color: #fff;
  font-weight: 700;
  padding: 0.75rem 1.75rem;
  border-radius: 999px;
  text-decoration: none;
  transition: all 0.2s;
}

.blog-404__btn:hover {
  background: #0d3d6e;
  transform: translateY(-2px);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .detail-body__inner { grid-template-columns: 1fr; }
  .detail-sidebar { position: relative; top: 0; }
}

@media (max-width: 768px) {
  .post-hero { padding: 2.5rem 0 3rem; }
  .post-hero__inner { padding: 0 1.25rem; }
  .detail-article { padding: 1.5rem; }
}

/* ===== TIPOGRAFÍA ===== */
.detail-article__resumen { font-size: var(--text-body-lg); }
.detail-article__content p { font-size: var(--text-body-lg); }
.detail-cta p            { font-size: var(--text-body); }
.detail-cta__btn         { font-size: var(--text-body); }
.sidebar-autor h4        { font-size: var(--text-card-title); }
.sidebar-autor span      { font-size: var(--text-small); }
.sidebar-cats h4         { font-size: var(--text-card-title); }
.sidebar-cat             { font-size: var(--text-small); }
.sidebar-relacionados h4 { font-size: var(--text-card-title); }
.sidebar-rel__item p     { font-size: var(--text-small); }
.sidebar-rel__item span  { font-size: var(--text-small); }
</style>