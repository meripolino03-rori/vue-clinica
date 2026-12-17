<template>
  <!-- Redes sociales (solo escritorio; en móvil están en el footer) -->
  <div class="social-sidebar">
    <a :href="SITE.redes.facebook" target="_blank" rel="noopener noreferrer" class="social-icon facebook" aria-label="Facebook de la clínica">
      <i class="bi bi-facebook" aria-hidden="true"></i>
    </a>
    <a :href="SITE.redes.instagram" target="_blank" rel="noopener noreferrer" class="social-icon instagram" aria-label="Instagram de la clínica">
      <i class="bi bi-instagram" aria-hidden="true"></i>
    </a>
  </div>

  <!-- Botón flotante de WhatsApp: siempre visible -->
  <a
    :href="waLink()"
    target="_blank"
    rel="noopener noreferrer"
    class="wa-float"
    :class="{ 'wa-float--compact': compacto }"
    aria-label="Escríbenos por WhatsApp para agendar tu cita"
    @click="trackEvent('whatsapp_click', { ubicacion: 'boton_flotante' })"
  >
    <i class="bi bi-whatsapp" aria-hidden="true"></i>
    <span class="wa-float__label">¿Agendamos tu cita?</span>
  </a>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { SITE, waLink } from '@/config/site.js'
import { trackEvent } from '@/composables/useConsent.js'

// En la portada del Inicio el botón se muestra compacto (solo icono) para no tapar
// el indicador de scroll; al bajar recupera su texto
const route = useRoute()
const scrollY = ref(window.scrollY)
let raf = 0
const onScroll = () => {
  if (raf) return
  raf = requestAnimationFrame(() => { raf = 0; scrollY.value = window.scrollY })
}
const compacto = computed(() => route.path === '/' && scrollY.value < window.innerHeight * 0.6)
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.social-sidebar {
  position: fixed;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 14px;
  z-index: 1500;
}

.social-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.25rem;
  text-decoration: none;
  transition: transform 0.2s ease;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25);
}
.social-icon:hover { transform: scale(1.1); }
.facebook { background-color: #1877f2; }
.instagram {
  background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%);
}

/* ── WhatsApp flotante (mismo estilo que el botón principal del inicio) ── */
.wa-float {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 1900;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: #80e89b;
  color: #134e86;
  text-decoration: none;
  border-radius: 999px;
  padding: 0.85rem 1.5rem 0.85rem 1.2rem;
  font-weight: 700;
  font-size: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.45);
  box-shadow:
    inset 0 2px 4px rgba(255, 255, 255, 0.45),
    inset 0 -2px 4px rgba(0, 0, 0, 0.05),
    0 6px 20px rgba(19, 78, 134, 0.25);
  transition: transform 0.2s ease, background 0.2s ease;
}
.wa-float i { font-size: 1.45rem; line-height: 1; }
.wa-float:hover { background: #6add89; transform: translateY(-3px); box-shadow: inset 0 2px 4px rgba(255,255,255,0.45), 0 12px 28px rgba(19, 78, 134, 0.3); }
.wa-float--compact {
  padding: 0;
  width: 60px;
  height: 60px;
  justify-content: center;
}
.wa-float--compact i { font-size: 1.8rem; }
.wa-float--compact .wa-float__label {
  position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
}

.wa-float:focus-visible { outline: 3px solid #f59e0b; outline-offset: 3px; }

/* Atención sutil: una onda cada 4 s y un pequeño "timbre" del icono cada 8 s */
.wa-float { animation: wa-enter 0.6s cubic-bezier(0.22, 1, 0.36, 1) 1.2s both; isolation: isolate; }
.wa-float::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 2px solid #80e89b;
  z-index: -1;
  animation: wa-ripple 4s cubic-bezier(0.22, 1, 0.36, 1) 2s infinite;
  pointer-events: none;
}
.wa-float i { animation: wa-ring 8s ease-in-out 3s infinite; transform-origin: 50% 60%; }
.wa-float:hover i { animation: none; transform: rotate(-8deg) scale(1.08); transition: transform 0.25s ease; }

/* usa translate/scale (no transform) para no bloquear el hover */
@keyframes wa-enter {
  from { opacity: 0; translate: 0 20px; scale: 0.9; }
  to   { opacity: 1; translate: 0 0; scale: 1; }
}
@keyframes wa-ripple {
  0%   { transform: scale(1); opacity: 0.7; }
  45%  { transform: scale(1.35, 1.6); opacity: 0; }
  100% { transform: scale(1.35, 1.6); opacity: 0; }
}
@keyframes wa-ring {
  0%, 88%, 100% { transform: rotate(0); }
  90% { transform: rotate(-14deg); }
  92% { transform: rotate(12deg); }
  94% { transform: rotate(-8deg); }
  96% { transform: rotate(5deg); }
}
@media (prefers-reduced-motion: reduce) {
  .wa-float, .wa-float::before, .wa-float i { animation: none !important; }
}

@media (max-width: 1024px) {
  .social-sidebar { display: none; }
}

@media (max-width: 640px) {
  .wa-float { right: 16px; bottom: 16px; padding: 0; width: 60px; height: 60px; justify-content: center; }
  .wa-float i { font-size: 1.8rem; }
  .wa-float__label {
    position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
  }
}
</style>
