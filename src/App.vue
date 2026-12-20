<template>
  <a href="#contenido" class="skip-link">Saltar al contenido</a>
  <AppNavbar />
  <div id="contenido">
    <RouterView />
  </div>
  <AppFooter />

  <SocialSidebar />
  <CookieBanner />
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { RouterView } from 'vue-router'
import { autoReveal } from './directives/reveal.js'
import AppNavbar from './components/layout/AppNavbar.vue'
import AppFooter from './components/layout/AppFooter.vue'
import SocialSidebar from './components/layout/SocialSidebar.vue'
import CookieBanner from './components/layout/CookieBanner.vue'

// Scroll reveal automático: cuando cambia el contenido de la página
// (navegación o secciones que aparecen), se preparan los nuevos elementos.
let mo = null
let pendiente = 0
onMounted(() => {
  const raiz = document.getElementById('contenido')
  const programar = () => {
    cancelAnimationFrame(pendiente)
    pendiente = requestAnimationFrame(() => autoReveal(raiz))
  }
  mo = new MutationObserver(programar)
  mo.observe(raiz, { childList: true, subtree: true })
  programar()
})
onUnmounted(() => mo?.disconnect())
</script>

<style>
.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 3000;
  background: #fff;
  color: #134e86;
  padding: 0.75rem 1rem;
  font-weight: 700;
}
.skip-link:focus { left: 1rem; top: 1rem; }

/* Evita que el margen negativo de algunas portadas "arrastre" este contenedor
   al cargar la página (eso hacía saltar todo el contenido 70 px). */
#contenido {
  display: flow-root;
  /* Mientras carga una página, el pie no aparece arriba para luego bajar de golpe */
  min-height: calc(100vh - var(--navbar-height));
}
</style>
