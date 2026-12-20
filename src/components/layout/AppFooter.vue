<template>
  <footer class="footer">

    <div class="footer__top">
      <div class="container footer__grid">

        <!-- Marca -->
        <div class="footer__brand">
          <RouterLink to="/" class="footer__logo">
            <span class="footer__logo-name">San Martín de Porres</span>
            <span class="footer__logo-sub">Clínica Odontológica</span>
          </RouterLink>
          <p class="footer__desc">Tu sonrisa es nuestra misión. Atención especializada para toda la familia en el corazón de Huánuco.</p>
          <div class="footer__social">
            <a :href="SITE.redes.facebook" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="bi bi-facebook" aria-hidden="true"></i></a>
            <a :href="SITE.redes.instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="bi bi-instagram" aria-hidden="true"></i></a>
          </div>
        </div>

        <!-- Links -->
        <nav class="footer__col" aria-label="Navegación del pie">
          <h2 class="footer__title">Navegación</h2>
          <ul>
            <li><RouterLink to="/">Inicio</RouterLink></li>
            <li><RouterLink to="/nosotros">Nosotros</RouterLink></li>
            <li><RouterLink to="/blog">Blog</RouterLink></li>
            <li><RouterLink to="/contacto">Contacto</RouterLink></li>
          </ul>
        </nav>

        <!-- Atención -->
        <div class="footer__col">
          <h2 class="footer__title">Atención</h2>
          <ul>
            <li><RouterLink to="/servicios/infantil">Atención Infantil</RouterLink></li>
            <li><RouterLink to="/servicios/adultos">Atención para Adultos</RouterLink></li>
          </ul>
        </div>

        <!-- Contacto -->
        <div class="footer__col">
          <h2 class="footer__title">Contacto</h2>
          <ul class="footer__contact">
            <li>
              <i class="bi bi-geo-alt-fill" aria-hidden="true"></i>
              {{ SITE.direccion.calle }}, {{ SITE.direccion.ciudad }}<br />
              <small class="footer__ref">{{ SITE.direccion.referencia }}</small>
            </li>
            <li v-for="h in SITE.horarios" :key="h.dias">
              <i class="bi bi-clock-fill" aria-hidden="true"></i>
              {{ h.dias }}: {{ h.horas }}
            </li>
            <li>
              <i class="bi bi-telephone-fill" aria-hidden="true"></i>
              <a :href="`tel:${SITE.telefono}`">{{ SITE.telefonoVisible }}</a>
            </li>
            <li v-if="SITE.email">
              <i class="bi bi-envelope-fill" aria-hidden="true"></i>
              <a :href="`mailto:${SITE.email}`">{{ SITE.email }}</a>
            </li>
          </ul>
        </div>

      </div>
    </div>

    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <div class="footer__copy">
          <p>© {{ year }} {{ SITE.nombre }}. Todos los derechos reservados.</p>
          <p class="footer__dev">Desarrollado por <strong>Rori</strong></p>
        </div>
        <nav class="footer__legal" aria-label="Información legal">
          <RouterLink to="/aviso-legal">Aviso legal</RouterLink>
          <RouterLink to="/politica-de-privacidad">Privacidad</RouterLink>
          <RouterLink to="/politica-de-cookies">Cookies</RouterLink>
          <button type="button" @click="reopen">Configurar cookies</button>
        </nav>
      </div>
    </div>

  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { SITE } from '@/config/site.js'
import { useConsent } from '@/composables/useConsent.js'

const { reopen } = useConsent()
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  background: #0f3a6a;
  color: rgba(255, 255, 255, 0.8);
}

.footer__top {
  padding: 4.5rem 0 3.5rem;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1.1fr 1.6fr;
  gap: 3rem;
  align-items: start;
}

/* Marca */
.footer__logo {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  text-decoration: none;
  margin-bottom: 1rem;
}

.footer__logo-name {
  font-size: 1.6rem;
  font-weight: 900;
  color: #fff;
  letter-spacing: -0.4px;
  line-height: 1.15;
}

.footer__logo-sub {
  font-size: 0.85rem;
  color: #80e89b;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.footer__desc {
  font-size: var(--text-small);
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.75;
  margin-bottom: 1.5rem;
  max-width: 320px;
}

.footer__social { display: flex; gap: 0.75rem; }
.footer__social a {
  width: 44px; height: 44px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #fff; font-size: 1.15rem;
  transition: background 0.2s, color 0.2s, transform 0.2s;
}
.footer__social a:hover { background: #80e89b; color: #134e86; transform: translateY(-3px); }

/* Columnas */
.footer__title {
  position: relative;
  font-size: var(--text-badge);
  font-weight: 800;
  color: #fff;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-bottom: 1.4rem;
  padding-bottom: 0.7rem;
}

.footer__title::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 28px;
  height: 3px;
  border-radius: 3px;
  background: #80e89b;
}

.footer__col ul {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer__col ul li a {
  font-size: var(--text-small);
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: color 0.2s, padding-left 0.2s;
}

.footer__col ul li a:hover {
  color: #80e89b;
}

.footer__col ul:not(.footer__contact) li a:hover {
  padding-left: 4px;
}

/* Contacto */
.footer__contact li {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  font-size: var(--text-small);
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.5;
}

.footer__contact li i {
  color: #80e89b;
  font-size: 1rem;
  margin-top: 2px;
  flex-shrink: 0;
}

.footer__contact a { overflow-wrap: anywhere; }
.footer__ref { color: rgba(255, 255, 255, 0.6); font-size: 0.85rem; }

/* Bottom */
.footer__bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1.4rem 0;
}

.footer__bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
  flex-wrap: wrap;
}

.footer__bottom p {
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.72);
  margin: 0;
}

.footer__legal { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; align-items: center; }
.footer__legal a, .footer__legal button {
  font-size: 0.88rem; color: rgba(255, 255, 255, 0.72); background: none; border: 0;
  padding: 0; font-family: inherit; text-decoration: none; cursor: pointer;
  transition: color 0.2s;
}
.footer__legal a:hover, .footer__legal button:hover { color: #80e89b; text-decoration: underline; text-underline-offset: 3px; }

.footer__copy { display: flex; flex-direction: column; gap: 0.3rem; }
.footer__bottom .footer__dev { font-size: 0.82rem; color: rgba(255, 255, 255, 0.6); }
.footer__dev strong { color: #80e89b; font-weight: 800; letter-spacing: 0.3px; }

@media (min-width: 769px) {
  /* deja sitio al botón flotante de WhatsApp */
  .footer__legal { margin-right: 230px; }
}

@media (max-width: 1024px) {
  .footer__grid { grid-template-columns: 1fr 1fr; gap: 2.5rem; }
}

@media (max-width: 768px) {
  .footer__top { padding: 3.5rem 0 2.5rem; }
  .footer__grid { grid-template-columns: 1fr 1fr; gap: 2rem; }
  .footer__brand, .footer__grid > .footer__col:last-child { grid-column: 1 / -1; }

  .footer__bottom { padding-bottom: 6rem; }
  .footer__bottom-inner {
    flex-direction: column;
    gap: 0.75rem;
    text-align: center;
  }
  .footer__legal { justify-content: center; }
}
</style>
