<template>
  <main class="blog-page">

    <!-- HERO -->
    <section class="hero-blog">
      <div class="hero-blog__inner">
        <span class="hero-blog__badge"><i class="bi bi-pencil-square"></i> Nuestro Blog</span>
        <h1 class="hero-blog__title">
          <svg class="hero-blog__spark hero-blog__spark--1" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" /></svg>
          <span class="glass-text" data-text="Secretos de una sonrisa sana">Secretos de una sonrisa sana</span>
          <svg class="hero-blog__spark hero-blog__spark--2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" /></svg>
        </h1>
        <p>Cosas que tu dentista quiere que sepas... pero que a veces no te dicen.</p>
      </div>
    </section>

    <!-- FILTROS Y BÚSQUEDA -->
    <section class="filtros">
      <div class="container filtros__inner">

        <div class="filtros__search">
          <i class="bi bi-search" aria-hidden="true"></i>
          <label for="buscar-blog" class="sr-only">Buscar artículos</label>
          <input
            id="buscar-blog"
            v-model="busqueda"
            type="text"
            placeholder="Buscar artículos..."
          />
          <button v-if="busqueda" @click="busqueda = ''" class="filtros__clear" aria-label="Borrar búsqueda">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
          <span v-else class="filtros__count" aria-live="polite">{{ articulosFiltrados.length }}</span>
        </div>

        <div class="filtros__cats" role="group" aria-label="Filtrar por tema">
          <button
            class="filtros__cat"
            :class="{ 'filtros__cat--active': categoriaActiva === 'Todos' }"
            @click="categoriaActiva = 'Todos'"
          >
            Todos
          </button>
          <button
            v-for="cat in categorias"
            :key="cat"
            class="filtros__cat"
            :class="{ 'filtros__cat--active': categoriaActiva === cat }"
            @click="categoriaActiva = cat"
          >
            {{ cat }}
          </button>
        </div>

      </div>
    </section>

    <!-- RESULTADOS -->
    <section class="resultados">
      <div class="container">
        <h2 class="sr-only">Artículos</h2>

        <div class="blog__grid" v-if="articulosFiltrados.length > 0">
          <RouterLink
            v-for="a in articulosFiltrados"
            :key="a.slug"
            :to="'/blog/' + a.slug"
            class="bcard"
          >
            <div class="bcard__img">
              <img :src="a.imagen" :alt="a.titulo" loading="lazy" />
            </div>
            <div class="bcard__body">
              <div class="bcard__cats">
                <span v-for="cat in a.categorias" :key="cat" class="bcard__cat">{{ cat }}</span>
              </div>
              <h3>{{ a.titulo }}</h3>
              <p>{{ a.resumen }}</p>
              <div class="bcard__meta">
                <span><i class="bi bi-person"></i> {{ a.autor }}</span>
                <span><i class="bi bi-clock"></i> {{ a.tiempo_lectura }}</span>
                <span><i class="bi bi-calendar3"></i> {{ a.fecha }}</span>
              </div>
            </div>
          </RouterLink>
        </div>

        <div class="blog__empty" v-else>
          <i class="bi bi-search"></i>
          <h3>No encontramos artículos</h3>
          <p>Intenta con otra búsqueda o categoría</p>
          <button @click="resetFiltros">Ver todos los artículos</button>
        </div>

      </div>
    </section>

  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useArticulos } from '@/composables/useArticulos.js'

const { articulos } = useArticulos()

const busqueda = ref('')
const categoriaActiva = ref('Todos')

const categorias = computed(() => {
  const cats = new Set()
  articulos.value.forEach(a => a.categorias.forEach(c => cats.add(c)))
  return [...cats].sort()
})

const articulosFiltrados = computed(() => {
  return articulos.value.filter(a => {
    const matchBusqueda = busqueda.value === '' ||
      a.titulo.toLowerCase().includes(busqueda.value.toLowerCase()) ||
      a.resumen.toLowerCase().includes(busqueda.value.toLowerCase())

    const matchCategoria = categoriaActiva.value === 'Todos' ||
      a.categorias.includes(categoriaActiva.value)

    return matchBusqueda && matchCategoria
  })
})

function resetFiltros() {
  busqueda.value = ''
  categoriaActiva.value = 'Todos'
}
</script>

<style scoped>
.blog-page {
  margin-top: calc(-1 * var(--navbar-height));
  padding-top: var(--navbar-height);
}

/* ===== HERO ===== */
.hero-blog {
  position: relative;
  background: #134e86;
  padding: 5rem 0 4.5rem;
  text-align: center;
}

.hero-blog__inner {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem;
}

.hero-blog__badge {
  display: flex;
  justify-content: center;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
  align-items: center;
  gap: 6px;
  color: #80e89b;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.hero-blog h1 {
  position: relative;
  display: inline-block;
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1rem;
  letter-spacing: -0.5px;
}

/* Título con brillo de cristal: un destello recorre las letras */
.glass-text {
  color: transparent;
  background: linear-gradient(
    110deg,
    #ffffff 0%, #ffffff 38%,
    #d9f7e3 44%, #ffffff 48%, #bfe3ff 53%,
    #ffffff 60%, #ffffff 100%
  );
  background-size: 260% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  filter: drop-shadow(0 2px 0 rgba(13, 53, 96, 0.35)) drop-shadow(0 0 22px rgba(142, 197, 255, 0.35));
  animation: brillo-cristal 5s ease-in-out 0.6s infinite;
}

@keyframes brillo-cristal {
  0%   { background-position: 100% 0; }
  45%  { background-position: 0% 0; }
  100% { background-position: 0% 0; }
}

.hero-blog__spark {
  position: absolute;
  fill: #80e89b;
  filter: drop-shadow(0 0 8px rgba(128, 232, 155, 0.8));
  animation: destello 2.6s ease-in-out infinite;
}
.hero-blog__spark--1 { width: 22px; height: 22px; left: -30px; top: -6px; }
.hero-blog__spark--2 { width: 16px; height: 16px; right: -24px; bottom: 2px; fill: #bfe3ff; animation-delay: 1.3s; }

@keyframes destello {
  0%, 100% { opacity: 0.4; transform: scale(0.75) rotate(0deg); }
  50%      { opacity: 1; transform: scale(1.1) rotate(20deg); }
}

.hero-blog p {
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.7;
}

/* ===== FILTROS (cristal) ===== */
.filtros {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  padding: 0.85rem 0;
  /* se queda fija bajo el navbar al bajar: los artículos se ven borrosos detrás */
  position: sticky;
  top: var(--navbar-height);
  z-index: 100;
  border-bottom: 1px solid rgba(128, 232, 155, 0.45);
  box-shadow: 0 8px 24px rgba(19, 78, 134, 0.06);
}

.filtros__inner {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.sr-only {
  position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
}

/* número de artículos dentro del buscador */
.filtros__count {
  flex-shrink: 0;
  min-width: 30px;
  height: 30px;
  padding: 0 0.5rem;
  border-radius: 9px;
  background: #eef4fb;
  color: #134e86;
  font-size: 0.85rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.filtros__search {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: rgba(255, 255, 255, 0.95);
  border: 1.5px solid #dbe7f3;
  border-radius: 16px;
  padding: 0 0.5rem 0 1rem;
  height: 44px;
  flex: 0 0 230px;
  box-shadow: inset 0 1px 0 #fff, 0 4px 14px rgba(19, 78, 134, 0.06);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.filtros__search:focus-within {
  border-color: #8ec5ff;
  box-shadow: 0 0 0 4px rgba(142, 197, 255, 0.3);
}

.filtros__search > i { color: #134e86; font-size: 1.1rem; flex-shrink: 0; }

.filtros__search input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  color: #1A1A2E;
  font-family: inherit;
  font-size: 1rem;
  height: 100%;
  min-width: 0;
}

.filtros__clear {
  background: #eef4fb;
  border: none;
  color: #134e86;
  cursor: pointer;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  flex-shrink: 0;
}

.filtros__cats {
  flex: 1;
  min-width: 0;
  display: flex;
  gap: 0.4rem;
  padding: 2px;
  overflow-x: auto;
  scrollbar-width: none;
  /* si no caben todos, se deslizan y el borde derecho se difumina */
  mask-image: linear-gradient(to right, #000 93%, transparent);
  -webkit-mask-image: linear-gradient(to right, #000 93%, transparent);
}
.filtros__cats::-webkit-scrollbar { display: none; }
.filtros__cats::-webkit-scrollbar { display: none; }

.filtros__cat {
  background: rgba(255, 255, 255, 0.75);
  border: 1.5px solid #dbe7f3;
  color: #134e86;
  font-weight: 700;
  font-size: 0.84rem;
  padding: 0.38rem 0.75rem;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all 0.2s;
  font-family: inherit;
}

.filtros__cat:hover { border-color: #80e89b; background: #f1fbf4; }

.filtros__cat--active,
.filtros__cat--active:hover {
  background: #80e89b;
  border-color: #80e89b;
  color: #0f3a6a;
  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.45), 0 4px 12px rgba(128, 232, 155, 0.4);
}

/* ===== RESULTADOS ===== */
.resultados {
  position: relative;
  background:
    radial-gradient(40% 30% at 0% 10%, rgba(128, 232, 155, 0.16), transparent 70%),
    radial-gradient(40% 30% at 100% 60%, rgba(142, 197, 255, 0.2), transparent 70%),
    linear-gradient(180deg, #f3f8fd 0%, #f6fbf7 100%);
  padding: 3.5rem 0 6rem;
}

.blog__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.75rem;
}

/* Tarjetas de cristal: al pasar el cursor se elevan como las tarjetas
   "Agenda tu cita / Te escuchamos…" del inicio */
.bcard {
  position: relative;
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(12px) saturate(1.2);
  -webkit-backdrop-filter: blur(12px) saturate(1.2);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 30px;
  overflow: hidden;
  text-decoration: none;
  box-shadow:
    0 15px 35px rgba(0, 0, 0, 0.06),
    inset 0 1px 1px rgba(255, 255, 255, 0.9),
    inset 0 -1px 1px rgba(255, 255, 255, 0.4);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}

.bcard:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(32, 95, 165, 0.12);
}

.bcard__img {
  position: relative;
  height: 180px;
  overflow: hidden;
  background: #e3eefb;
}

.bcard__img img { filter: brightness(1.06) saturate(1.08); }

.bcard__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
  display: block;
}

.bcard:hover .bcard__img img { transform: scale(1.05); }

.bcard__body {
  padding: 1.25rem 1.4rem 1.3rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  flex: 1;
}

.bcard__cats { display: flex; flex-wrap: wrap; gap: 0.4rem; }

.bcard__cat {
  background: #e6f2ff;
  color: #134e86;
  border: 1px solid #cfe4fb;
  font-weight: 800;
  padding: 0.2rem 0.75rem;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.bcard__cat:hover { background: #134e86; border-color: #134e86; color: #fff; }

.bcard__body h3 {
  font-weight: 800;
  color: #134e86;
  line-height: 1.3;
  transition: color 0.2s;
}

.bcard:hover .bcard__body h3 { color: #0d3560; }

.bcard__body p {
  color: #4b5563;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bcard__meta {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid #e7eef6;
}

.bcard__meta span {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #4b5563;
}

.bcard__meta i { font-size: 0.85rem; color: #134e86; }

/* ===== EMPTY ===== */
.blog__empty {
  text-align: center;
  padding: 5rem 0;
}

.blog__empty i {
  font-size: 3rem;
  color: #80e89b;
  display: block;
  margin-bottom: 1rem;
}

.blog__empty h3 {
  font-weight: 800;
  color: #134e86;
  margin-bottom: 0.5rem;
}

.blog__empty p {
  color: #6B7280;
  margin-bottom: 1.5rem;
}

.blog__empty button {
  background: #134e86;
  color: #fff;
  font-weight: 700;
  padding: 0.75rem 1.75rem;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s;
}

.blog__empty button:hover {
  background: #0d3d6e;
  transform: translateY(-2px);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .blog__grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .blog__grid { grid-template-columns: 1fr; }
  .filtros { position: relative; top: 0; }   /* en móvil no se fija para no tapar la pantalla */
  .filtros__inner { flex-direction: column; align-items: stretch; gap: 0.75rem; }
  /* en móvil los temas se deslizan en una sola línea */
  .filtros__cats {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    margin-inline: -1rem;
    padding: 2px 1rem;
    mask-image: linear-gradient(to right, #000 88%, transparent);
    -webkit-mask-image: linear-gradient(to right, #000 88%, transparent);
  }
  .filtros__cats::-webkit-scrollbar { display: none; }
  .filtros__search { flex-basis: auto; }
}

/* ===== TIPOGRAFÍA ===== */
.hero-blog__badge { font-size: var(--text-badge); }
.hero-blog h1     { font-size: var(--text-hero-title); }
.hero-blog p      { font-size: var(--text-body-lg); }
.filtros__search input { font-size: var(--text-body); }
.filtros__cat     { font-size: var(--text-small); }
.bcard__cat       { font-size: var(--text-badge); }
.bcard__body h3   { font-size: var(--text-card-title); }
.bcard__body p    { font-size: var(--text-body); }
.bcard__meta span { font-size: var(--text-small); }
.blog__empty h3   { font-size: var(--text-section-title); }
.blog__empty p    { font-size: var(--text-body); }
.blog__empty button { font-size: var(--text-body); }
</style>
