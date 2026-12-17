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
              {{ SITE.direccion.calle }}, {{ SITE.direccion.ciudad }}
            </li>
            <li v-for="h in SITE.horarios" :key="h.dias">
              <i class="bi bi-clock-fill" aria-hidden="true"></i>
              {{ h.dias }}: {{ h.horas }}
            </li>
            <li>
              <i class="bi bi-telephone-fill" aria-hidden="true"></i>
              <a :href="`tel:${SITE.telefono}`">{{ SITE.telefonoVisible }}</a>
            </li>
            <li>
              <i class="bi bi-envelope-fill" aria-hidden="true"></i>
              <a :href="`mailto:${SITE.email}`">{{ SITE.email }}</a>
            </li>
          </ul>
        </div>

      </div>
    </div>

    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <p>© {{ year }} {{ SITE.nombre }}. Todos los derechos reservados.</p>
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
}

.footer__top {
  padding: 5rem 0 4rem;
}

.footer__grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: 3rem;
}

/* Marca */
.footer__logo {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  margin-bottom: 1.25rem;
}

.footer__logo-name {
  font-size: 1.35rem;
  font-weight: 900;
  color: #fff;
  letter-spacing: -0.3px;
}

.footer__logo-sub {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.75);
  font-weight: 500;
  letter-spacing: 0.5px;
}

.footer__desc {
  font-size: 0.875rem;
  color: rgba(255,255,255,0.78);
  line-height: 1.8;
  margin-bottom: 1.75rem;
  max-width: 280px;
}

.footer__social { display: flex; gap: 0.75rem; }
.footer__social a {
  width: 40px; height: 40px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,0.12); color: #fff; font-size: 1.1rem;
  transition: background 0.2s;
}
.footer__social a:hover { background: rgba(255,255,255,0.25); }

.footer__contact a { color: inherit; }
.footer__contact a:hover { color: #80e89b; }

.footer__legal { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }
.footer__legal a, .footer__legal button {
  font-size: 0.8rem; color: rgba(255,255,255,0.75); background: none;
  padding: 0; font-family: inherit; text-decoration: underline; text-underline-offset: 3px;
}
.footer__legal a:hover, .footer__legal button:hover { color: #80e89b; }

.footer__wa {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #25D366;
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.6rem 1.25rem;
  border-radius: 999px;
  text-decoration: none;
  transition: all 0.2s;
}

.footer__wa:hover {
  background: #1da851;
  transform: translateY(-2px);
}

/* Columnas */
.footer__title {
  font-size: 0.75rem;
  font-weight: 800;
  color: #fff;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-bottom: 1.25rem;
}

.footer__col ul {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer__col ul li a {
  font-size: 0.875rem;
  color: rgba(255,255,255,0.78);
  text-decoration: none;
  transition: color 0.2s;
}

.footer__col ul li a:hover {
  color: #80e89b;
}

/* Contacto */
.footer__contact {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.footer__contact li {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.85rem;
  color: rgba(255,255,255,0.78);
  line-height: 1.5;
}

.footer__contact li i {
  color: #80e89b;
  font-size: 0.9rem;
  margin-top: 2px;
  flex-shrink: 0;
}

/* Bottom */
.footer__bottom {
  border-top: 1px solid rgba(255,255,255,0.08);
  padding: 1.5rem 0;
}

.footer__bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.footer__bottom p {
  font-size: 0.8rem;
  color: rgba(255,255,255,0.75);
}

.footer__bottom i {
  color: #ef4444;
  font-size: 0.75rem;
}

@media (max-width: 768px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  .footer__brand {
    grid-column: 1 / -1;
  }

  .footer__bottom { padding-bottom: 6rem; }
  .footer__legal { justify-content: center; }
  .footer__bottom-inner {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }
}
</style>