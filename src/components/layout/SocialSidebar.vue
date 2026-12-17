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

/* ── WhatsApp flotante ── */
.wa-float {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 1900;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: #15803d;
  color: #fff;
  text-decoration: none;
  border-radius: 999px;
  padding: 0.85rem 1.25rem 0.85rem 1rem;
  font-weight: 800;
  font-size: 0.95rem;
  box-shadow: 0 8px 24px rgba(21, 128, 61, 0.45);
  transition: transform 0.2s ease, background 0.2s ease;
  animation: wa-pulse 2.6s ease-in-out infinite;
}
.wa-float i { font-size: 1.6rem; line-height: 1; }
.wa-float:hover { background: #116a32; transform: translateY(-3px); }
.wa-float:focus-visible { outline: 3px solid #80e89b; outline-offset: 3px; }

@keyframes wa-pulse {
  0%, 100% { box-shadow: 0 8px 24px rgba(21, 128, 61, 0.45), 0 0 0 0 rgba(21, 128, 61, 0.45); }
  50% { box-shadow: 0 8px 24px rgba(21, 128, 61, 0.45), 0 0 0 12px rgba(21, 128, 61, 0); }
}
@media (prefers-reduced-motion: reduce) { .wa-float { animation: none; } }

@media (max-width: 1024px) {
  .social-sidebar { display: none; }
}

@media (max-width: 640px) {
  .wa-float { right: 16px; bottom: 16px; padding: 0; width: 60px; height: 60px; justify-content: center; }
  .wa-float i { font-size: 1.9rem; }
  .wa-float__label {
    position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
  }
}
</style>
