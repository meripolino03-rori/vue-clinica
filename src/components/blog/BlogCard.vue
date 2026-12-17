<template>
  <RouterLink :to="`/blog/${articulo.slug}`" class="bcard">
    <div class="bcard__img">
      <img :src="articulo.imagen" :alt="articulo.titulo" loading="lazy" decoding="async" />
      <span class="bcard__cat">{{ articulo.categorias[0] }}</span>
    </div>

    <div class="bcard__body">
      <div class="bcard__meta">
        <span><i class="bi bi-calendar3" aria-hidden="true"></i> {{ articulo.fecha }}</span>
        <span class="bcard__dot" aria-hidden="true">•</span>
        <span><i class="bi bi-clock" aria-hidden="true"></i> {{ articulo.tiempo_lectura }} de lectura</span>
      </div>

      <h3>{{ articulo.titulo }}</h3>
      <p>{{ articulo.resumen }}</p>

      <div class="bcard__footer">
        <span class="bcard__autor">
          <span class="bcard__avatar" aria-hidden="true">{{ iniciales }}</span>
          {{ articulo.autor }}
        </span>
        <span class="bcard__more">Leer <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({ articulo: { type: Object, required: true } })

const iniciales = computed(() =>
  props.articulo.autor
    .replace(/^(Dra?\.)\s*/, '')
    .split(' ')
    .slice(0, 2)
    .map(p => p[0])
    .join('')
)
</script>

<style scoped>
.bcard {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 24px;
  overflow: hidden;
  text-decoration: none;
  border: 1px solid #ece7df;
  box-shadow: 0 2px 12px rgba(19, 78, 134, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.bcard:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 36px rgba(19, 78, 134, 0.14);
}

.bcard__img {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #e8f1fb;
}

.bcard__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.bcard:hover .bcard__img img { transform: scale(1.05); }

.bcard__cat {
  position: absolute;
  top: 14px;
  left: 14px;
  background: #80e89b;
  color: #134e86;
  font-size: 0.78rem;
  font-weight: 800;
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.bcard__body {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 1.4rem 1.5rem 1.5rem;
  flex: 1;
}

.bcard__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  color: #5b6472;
  font-weight: 600;
}

.bcard__meta i { color: #134e86; margin-right: 3px; }
.bcard__dot { color: #c4ccd6; }

.bcard h3 {
  font-size: 1.2rem;
  font-weight: 900;
  color: #134e86;
  line-height: 1.3;
  letter-spacing: -0.2px;
}

.bcard p {
  font-size: 0.95rem;
  color: #4b5563;
  line-height: 1.65;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bcard__footer {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1.5px solid #f1ede6;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.bcard__autor {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: #1f2937;
}

.bcard__avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #134e86;
  color: #fff;
  font-size: 0.72rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.bcard__more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 800;
  font-size: 0.88rem;
  color: #134e86;
  white-space: nowrap;
}

.bcard__more i { transition: transform 0.2s; }
.bcard:hover .bcard__more i { transform: translateX(4px); }
</style>
