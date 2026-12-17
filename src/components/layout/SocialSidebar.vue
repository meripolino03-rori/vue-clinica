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
    aria-label="Escríbenos por WhatsApp para agendar tu cita"
    @click="trackEvent('whatsapp_click', { ubicacion: 'boton_flotante' })"
  >
    <i class="bi bi-whatsapp" aria-hidden="true"></i>
    <span class="wa-float__label">¿Agendamos tu cita?</span>
  </a>
</template>

<script setup>
import { SITE, waLink } from '@/config/site.js'
import { trackEvent } from '@/composables/useConsent.js'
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
  animation: wa-pulse 3s ease-in-out infinite;
}
.wa-float i { font-size: 1.45rem; line-height: 1; }
.wa-float:hover { background: #6add89; transform: translateY(-2px); }
.wa-float:focus-visible { outline: 3px solid #f59e0b; outline-offset: 3px; }

@keyframes wa-pulse {
  0%, 100% {
    box-shadow:
      inset 0 2px 4px rgba(255, 255, 255, 0.45),
      inset 0 -2px 4px rgba(0, 0, 0, 0.05),
      0 6px 20px rgba(19, 78, 134, 0.25);
  }
  50% {
    box-shadow:
      inset 0 2px 4px rgba(255, 255, 255, 0.45),
      inset 0 -2px 4px rgba(0, 0, 0, 0.05),
      0 8px 25px rgba(128, 232, 155, 0.6);
  }
}
@media (prefers-reduced-motion: reduce) { .wa-float { animation: none; } }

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
