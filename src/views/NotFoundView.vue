<template>
  <main class="nf">
    <div class="container nf__inner">
      <img loading="lazy" decoding="async" src="@/assets/images/icono-diente.webp" alt="" class="nf__img" width="160" height="160" />
      <p class="nf__code">404</p>
      <h1>¡Ups! Esta página se nos escapó</h1>
      <p class="nf__text">
        La página que buscas no existe o cambió de lugar. Te dejamos algunos atajos:
      </p>
      <nav class="nf__links" aria-label="Enlaces útiles">
        <RouterLink to="/">Inicio</RouterLink>
        <RouterLink to="/servicios/infantil">Atención infantil</RouterLink>
        <RouterLink to="/servicios/adultos">Atención para adultos</RouterLink>
        <RouterLink to="/contacto">Contacto</RouterLink>
      </nav>
      <a :href="waLink()" target="_blank" rel="noopener" class="btn-cta">
        <i class="bi bi-whatsapp" aria-hidden="true"></i> {{ CTA_TEXTO }}
      </a>
    </div>
  </main>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { waLink, CTA_TEXTO } from '@/config/site.js'
</script>

<style scoped>
.nf {
  min-height: 75vh;
  padding: 4rem 0 5rem;
  background: #f5f9fd;
  text-align: center;
}
.nf__inner { max-width: 640px; }
.nf__img { width: 140px; height: auto; margin: 0 auto 0.5rem; display: block; }
.nf__code {
  font-size: 4.5rem;
  font-weight: 900;
  color: #134e86;
  line-height: 1;
  margin: 0;
}
.nf h1 { font-size: 1.75rem; color: #0f3a6a; margin: 0.75rem 0; }
.nf__text { color: #4b5563; margin-bottom: 1.5rem; }
.nf__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
  margin-bottom: 2rem;
}
.nf__links a {
  padding: 0.5rem 1rem;
  border-radius: 999px;
  border: 1.5px solid #134e86;
  color: #134e86;
  font-weight: 700;
  text-decoration: none;
  font-size: 0.9rem;
}
.nf__links a:hover { background: #134e86; color: #fff; }
</style>
