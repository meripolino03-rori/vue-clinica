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
import { RouterView } from 'vue-router'
import AppNavbar from './components/layout/AppNavbar.vue'
import AppFooter from './components/layout/AppFooter.vue'
import SocialSidebar from './components/layout/SocialSidebar.vue'
import CookieBanner from './components/layout/CookieBanner.vue'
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
</style>
