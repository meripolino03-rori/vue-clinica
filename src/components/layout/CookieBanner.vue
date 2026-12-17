<template>
  <transition name="cookie">
    <div v-if="bannerVisible" class="cookie" role="dialog" aria-live="polite" aria-label="Aviso de cookies">
      <p class="cookie__text">
        Usamos cookies propias necesarias y, si lo aceptas, cookies de analítica para saber cómo se usa la web.
        Más información en nuestra <RouterLink to="/politica-de-cookies">Política de cookies</RouterLink>.
      </p>
      <div class="cookie__btns">
        <button type="button" class="cookie__btn cookie__btn--ghost" @click="rejectOptional">Solo necesarias</button>
        <button type="button" class="cookie__btn cookie__btn--ghost" @click="acceptAll">Aceptar todas</button>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useConsent } from '@/composables/useConsent.js'

const { bannerVisible, acceptAll, rejectOptional } = useConsent()
</script>

<style scoped>
.cookie {
  position: fixed;
  left: 1rem;
  right: 1rem;
  bottom: 6rem;
  z-index: 2000;
  max-width: 720px;
  margin: 0 auto;
  background: #0f3a6a;
  color: #fff;
  border-radius: 16px;
  padding: 1.1rem 1.25rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  display: flex;
  gap: 1rem;
  align-items: center;
}
.cookie__text { margin: 0; font-size: 0.88rem; line-height: 1.55; }
.cookie__text a { color: #80e89b; font-weight: 700; }
.cookie__btns { display: flex; gap: 0.5rem; flex-shrink: 0; }
/* Ambos botones con el mismo peso visual: rechazar debe ser tan fácil como aceptar */
.cookie__btn {
  font-family: inherit;
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  border: 1.5px solid #fff;
  background: transparent;
  color: #fff;
}
.cookie__btn:hover, .cookie__btn:focus-visible { background: #fff; color: #0f3a6a; }

@media (max-width: 640px) {
  .cookie { flex-direction: column; align-items: stretch; bottom: 5.5rem; }
  .cookie__btns { justify-content: stretch; }
  .cookie__btn { flex: 1; }
}

.cookie-enter-active, .cookie-leave-active { transition: opacity 0.25s, transform 0.25s; }
.cookie-enter-from, .cookie-leave-to { opacity: 0; transform: translateY(12px); }
</style>
