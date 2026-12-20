<template>
  <main>
   <div class="contacto-top">
    <!-- HERO -->
    <section class="hero-ct">
      <div class="hero-ct__inner">
        <div class="hero-ct__content">
          <span class="hero-ct__badge"><i class="bi bi-geo-alt-fill"></i> Encuéntranos</span>
          <h1>Estamos aquí para cuidar tu sonrisa</h1>
          <p>Visítanos en el corazón de Huánuco. Escríbenos, llámanos o ven directamente: te atendemos con gusto.</p>
        </div>
      </div>
    </section>

    <!-- FORMULARIO -->
    <section class="formulario">
      <div class="container formulario__inner">

        <div class="formulario__content">
          <span class="formulario__tag">
            <img :src="dienteOrbita" alt="" class="formulario__diente" width="36" height="24" aria-hidden="true" />
            Escríbenos
          </span>
          <h2>¿Tienes alguna consulta?</h2>
          <p>Completa el formulario y te responderemos a la brevedad.</p>
          <div class="formulario__rapido">
            <div class="rapido__texto">
              <h3>¿Prefieres otra forma?</h3>
              <p>Llámanos directamente o abre la ruta para llegar a la clínica.</p>
            </div>
            <div class="rapido__btns">
              <a :href="`tel:${SITE.telefono}`" class="rapido__btn rapido__btn--llamar">
                <i class="bi bi-telephone-fill" aria-hidden="true"></i> Llamar ahora
              </a>
              <a :href="mapsUrl" target="_blank" rel="noopener" class="rapido__btn rapido__btn--ruta">
                <i class="bi bi-signpost-split-fill" aria-hidden="true"></i> Cómo llegar
              </a>
            </div>
          </div>

          <ul class="info__items">
            <li class="info__item" v-for="item in infoItems" :key="item.titulo">
              <div class="info__text">
                <div class="info__head">
                  <div class="info__icon"><i :class="item.icono" aria-hidden="true"></i></div>
                  <h3>{{ item.titulo }}</h3>
                </div>
                <p v-for="linea in item.lineas" :key="linea">
                  <a v-if="item.href" :href="item.href" :target="item.externo ? '_blank' : undefined" :rel="item.externo ? 'noopener noreferrer' : undefined">{{ linea }}</a>
                  <template v-else>{{ linea }}</template>
                </p>
              </div>
            </li>
          </ul>
        </div>

        <form class="formulario__form" @submit.prevent="enviarFormulario" novalidate>
          <!-- Anti-spam: campo trampa (los bots lo rellenan, las personas no lo ven) -->
          <div class="hp-field" aria-hidden="true">
            <label for="f-web">No rellenar este campo</label>
            <input id="f-web" v-model="form.web" type="text" name="website" tabindex="-1" autocomplete="off" />
          </div>

          <div class="form__row">
            <div class="form__group">
              <label for="f-nombre">Nombre completo *</label>
              <input id="f-nombre" v-model.trim="form.nombre" type="text" placeholder="Tu nombre" autocomplete="name" required maxlength="80" />
            </div>
            <div class="form__group">
              <label for="f-tel">Teléfono</label>
              <input id="f-tel" v-model.trim="form.telefono" type="tel" placeholder="Tu teléfono" autocomplete="tel" maxlength="20" />
            </div>
          </div>
          <div class="form__group">
            <label for="f-email">Correo electrónico</label>
            <input id="f-email" v-model.trim="form.email" type="email" placeholder="tu@correo.com" autocomplete="email" maxlength="120" />
          </div>
          <div class="form__group">
            <label for="f-servicio">Servicio de interés</label>
            <select id="f-servicio" v-model="form.servicio">
              <option value="">Selecciona un servicio</option>
              <option v-for="s in servicios" :key="s" :value="s">{{ s }}</option>
            </select>
          </div>
          <div class="form__group">
            <label for="f-mensaje">Mensaje</label>
            <textarea id="f-mensaje" v-model.trim="form.mensaje" placeholder="¿En qué podemos ayudarte?" rows="3" maxlength="1000"></textarea>
          </div>
          <label class="form__consent" for="f-consent">
            <input id="f-consent" v-model="form.acepto" type="checkbox" required />
            <span>He leído y acepto la <RouterLink to="/politica-de-privacidad">Política de privacidad</RouterLink>.</span>
          </label>
          <p v-if="error" class="form__error" role="alert">{{ error }}</p>
          <button type="submit" class="form__btn" :class="{ 'form__btn--enviado': enviado }">
            <i class="bi" :class="enviado ? 'bi-check-lg' : 'bi-whatsapp'" aria-hidden="true"></i>
            {{ enviado ? '¡Listo! Te abrimos WhatsApp' : 'Enviar por WhatsApp' }}
          </button>
        </form>

      </div>
    </section>
   </div>

    <!-- PRIMERA CITA: QUÉ ESPERAR -->
    <section class="pasos" aria-labelledby="pasos-titulo">
      <div class="container">
        <h2 id="pasos-titulo" class="pasos__titulo">¿Qué pasa después de escribirnos?</h2>
        <ol class="pasos__lista">
          <li v-for="(p, i) in pasos" :key="p.titulo" class="pasos__item">
            <span class="pasos__num" aria-hidden="true">{{ i + 1 }}</span>
            <div>
              <h3>{{ p.titulo }}</h3>
              <p>{{ p.texto }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- CTA FINAL: REDES -->
    <section class="cta-final">
      <div class="container cta-final__inner">
        <div>
          <h2>Síguenos en redes</h2>
          <p>Consejos de salud bucal, novedades y sonrisas de nuestros pacientes.</p>
        </div>
        <div class="cta-final__btns">
          <a :href="SITE.redes.facebook" target="_blank" rel="noopener noreferrer" class="cta-final__btn cta-final__btn--fb">
            <i class="bi bi-facebook" aria-hidden="true"></i> Facebook
          </a>
          <a :href="SITE.redes.instagram" target="_blank" rel="noopener noreferrer" class="cta-final__btn cta-final__btn--ig">
            <i class="bi bi-instagram" aria-hidden="true"></i> Instagram
          </a>
        </div>
      </div>
    </section>

  </main>
</template>

<script setup>
// Qué esperar en la primera cita (reduce la incertidumbre, sobre todo de los papás)
const pasos = [
  { titulo: 'Te respondemos', texto: 'Por WhatsApp, en horario de atención, y coordinamos el día y la hora que te queden mejor.' },
  { titulo: 'Te evaluamos con calma', texto: 'Revisamos tu boca (o la de tu hijo), resolvemos tus dudas y no hacemos nada sin explicarte antes.' },
  { titulo: 'Recibes tu plan', texto: 'Te mostramos las opciones, cuántas citas necesitas y el costo, para que decidas tranquilo.' },
]

import { SITE, waLink } from '@/config/site.js'
import dienteOrbita from '@/assets/images/diente-orbita.webp'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { trackEvent } from '@/composables/useConsent.js'

const mapsUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('Jr. 28 de Julio 844, Huánuco, Perú')

const infoItems = [
  { icono: 'bi bi-geo-alt-fill',   titulo: 'Dirección', lineas: [`${SITE.direccion.calle}, ${SITE.direccion.ciudad}`, SITE.direccion.referencia] },
  { icono: 'bi bi-telephone-fill', titulo: 'Teléfono',  lineas: [SITE.telefonoVisible], href: `tel:${SITE.telefono}` },
  SITE.email
    ? { icono: 'bi bi-envelope-fill', titulo: 'Correo', lineas: [SITE.email.replace('@', '@\u200b')], href: `mailto:${SITE.email}` }
    : { icono: 'bi bi-facebook', titulo: 'Facebook', lineas: ['Clínica Dental San Martín de Porres'], href: SITE.redes.facebook, externo: true },
  { icono: 'bi bi-clock-fill',     titulo: 'Horarios',  lineas: SITE.horarios.map(h => `${h.dias}: ${h.horas}`) },
]

const servicios = [
  'Consulta General', 'Odontopediatría', 'Ortodoncia y Ortopedia', 'Limpieza Dental',
  'Curaciones con Resina', 'Blanqueamiento', 'Carillas', 'Endodoncia', 'Prótesis',
  'Rehabilitación', 'Cirugía Oral', 'Otro',
]

const vacio = () => ({ nombre: '', telefono: '', email: '', servicio: '', mensaje: '', acepto: false, web: '' })
const form = ref(vacio())
const enviado = ref(false)
const error = ref('')
const cargadoEn = Date.now()
let ultimoEnvio = 0

function enviarFormulario() {
  error.value = ''
  const f = form.value

  // ── Protección anti-spam ──
  if (f.web) return                                  // bot: rellenó el campo trampa
  if (Date.now() - cargadoEn < 3000) return          // bot: envió en menos de 3 segundos
  if (Date.now() - ultimoEnvio < 30000) {             // evita envíos repetidos
    error.value = 'Ya enviaste un mensaje. Espera unos segundos antes de volver a intentarlo.'
    return
  }
  if (/https?:\/\/|www\./i.test(f.mensaje)) {
    error.value = 'Por seguridad, no incluyas enlaces en el mensaje.'
    return
  }

  // ── Validación ──
  if (f.nombre.length < 2) { error.value = 'Escribe tu nombre.'; return }
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) { error.value = 'Revisa tu correo electrónico.'; return }
  if (!f.acepto) { error.value = 'Debes aceptar la Política de privacidad.'; return }

  const partes = [
    `Hola, soy ${f.nombre}.`,
    `Me interesa: ${f.servicio || 'consulta general'}.`,
    f.mensaje,
    f.telefono && `Teléfono: ${f.telefono}`,
    f.email && `Correo: ${f.email}`,
  ].filter(Boolean)

  ultimoEnvio = Date.now()
  trackEvent('formulario_contacto', { servicio: f.servicio || 'general' })
  window.open(waLink(partes.join(' ')), '_blank', 'noopener')
  enviado.value = true
  setTimeout(() => {
    enviado.value = false
    form.value = vacio()
  }, 3000)
}
</script>

<style scoped>
/* ============================================================
   HERO
============================================================ */
/* Formulario en el azul más claro */
.contacto-top {
  background:
    radial-gradient(ellipse 55% 40% at 90% 30%, rgba(142, 197, 255, 0.4), transparent 70%),
    linear-gradient(160deg, #1c64a8 0%, #2C6CB5 55%, #3b7fc4 100%);
}

/* Portada en el azul oscuro de la marca */
.hero-ct {
  position: relative;
  background: #134e86;
  overflow: hidden;
  display: flex;
  align-items: center;
  margin-top: calc(-1 * var(--navbar-height));
  padding: calc(var(--navbar-height) + 4.5rem) 0 4.5rem;
}




.hero-ct__inner {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 4rem;
}

.hero-ct__content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.1rem;
}

.hero-ct__badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #80e89b;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  font-size: var(--text-badge);
}

.hero-ct__content h1 {
  font-weight: 900;
  color: #fff;
  line-height: 1.1;
  letter-spacing: -0.5px;
  font-size: var(--text-hero-title);
}

@media (min-width: 1100px) {
  .hero-ct__content h1 { white-space: nowrap; }
}

.hero-ct__content p {
  max-width: 700px;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.8;
  font-size: var(--text-body-lg);
}

/* ============================================================
   DATOS DE CONTACTO (debajo de «Respuesta inmediata»)
============================================================ */
.info__items {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
  margin-top: 1rem;
  list-style: none;
  padding: 0;
}

.info__item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0.85rem 1.1rem;
  background: #fff;
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.15);
  transition: transform 0.25s, box-shadow 0.25s;
  min-width: 0;
}

.info__item:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.2);
}

.info__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #3ccf6e;
  font-size: 1.3rem;
  flex-shrink: 0;
}

.info__head { display: flex; align-items: center; gap: 0.55rem; margin-bottom: 0.3rem; }

.info__text { min-width: 0; }

.info__text h3 {
  font-weight: 800;
  color: #134e86;
  margin: 0;
  font-size: var(--text-body);
}

.info__text p {
  color: #3d6a96;
  line-height: 1.5;
  font-size: 0.9rem;
  margin: 0;
}

.info__text a { color: inherit; text-decoration: none; }
.info__text a:hover { text-decoration: underline; }

/* ============================================================
   FORMULARIO
============================================================ */
.formulario {
  background: transparent;
  padding: 4rem 0 5rem;
}

.formulario__inner {
  display: grid;
  grid-template-columns: 1fr minmax(0, 560px);
  gap: 5rem;
  align-items: stretch;
}

.formulario__tag {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow:
    inset 0 2px 4px rgba(255, 255, 255, 0.1),
    0 4px 12px rgba(0, 0, 0, 0.1);
  color: #fff;
  font-weight: 700;
  padding: 0.3rem 0.9rem;
  border-radius: 999px;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 0.85rem;
  font-size: var(--text-badge);
}

.formulario__content {
  display: flex;
  flex-direction: column;
}

.formulario__content h2 {
  font-weight: 900;
  color: #80e89b;
  line-height: 1.15;
  margin-bottom: 0.6rem;
  letter-spacing: -0.5px;
  font-size: var(--text-section-title);
}

.formulario__content > p {
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.7;
  margin-bottom: 1.5rem;
  font-size: var(--text-body);
}

.formulario__diente {
  width: 34px;
  height: auto;
  margin: -6px 0 -6px -6px;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.25));
}

.formulario__rapido {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 1.1rem 1.25rem;
}

.rapido__texto h3 {
  font-weight: 700;
  margin-bottom: 0.15rem;
  color: #fff;
  font-size: var(--text-card-title);
}

.rapido__texto p {
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.45;
  font-size: var(--text-small);
  margin: 0;
}

.rapido__btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.rapido__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 800;
  padding: 0.7rem 1rem;
  border-radius: 999px;
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.2s, color 0.2s, transform 0.2s, box-shadow 0.2s;
  font-size: var(--text-small);
}

.rapido__btn--llamar {
  background: #fff;
  color: #134e86;
}

.rapido__btn--llamar:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.2);
}

.rapido__btn--ruta {
  background: transparent;
  color: #fff;
  border: 2px solid rgba(255, 255, 255, 0.6);
}

.rapido__btn--ruta:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: #fff;
  transform: translateY(-2px);
}

.rapido__btn i { color: #80e89b; }
.rapido__btn--llamar i { color: #134e86; }

.formulario__form {
  background: rgba(255, 255, 255, 0.08);
  border: 1.5px solid rgba(255, 255, 255, 0.2);
  border-radius: 24px;
  padding: 2rem;
  box-shadow:
    inset 0 2px 4px rgba(255, 255, 255, 0.05),
    0 8px 32px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.form__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 0.85rem;
}

.form__group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}

.form__group label {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.75);
  font-size: var(--text-small);
}

.form__group input,
.form__group select,
.form__group textarea {
  padding: 0.85rem 1.25rem;
  border: 1.5px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  font-family: inherit;
  color: #fff;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  background: rgba(255, 255, 255, 0.1);
  font-size: var(--text-body);
  backdrop-filter: blur(4px);
  width: 100%;
  min-width: 0;
}

.form__group textarea {
  border-radius: 16px;
  resize: vertical;
}

.form__group input::placeholder,
.form__group textarea::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.form__group select option {
  background: #134e86;
  color: #fff;
}

.form__group input:focus,
.form__group select:focus,
.form__group textarea:focus {
  border-color: #80e89b;
  background: rgba(255, 255, 255, 0.18);
  box-shadow: 0 0 0 3px rgba(128, 232, 155, 0.15);
}

.form__consent {
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  font-size: 0.85rem;
  line-height: 1.5;
  margin: 0.25rem 0 0.25rem;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.9);
}
.form__consent input { margin-top: 3px; width: 18px; height: 18px; flex-shrink: 0; }
.form__consent a { font-weight: 700; text-decoration: underline; color: #80e89b; }
.form__error {
  background: #fef2f2;
  color: #991b1b;
  border-radius: 8px;
  padding: 0.6rem 0.8rem;
  font-size: 0.85rem;
  margin-bottom: 0.75rem;
}

.form__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #80e89b;
  color: #134e86;
  font-weight: 800;
  padding: 0.85rem 2rem;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s;
  font-size: var(--text-body);
  margin-top: 0.5rem;
}

.form__btn:hover {
  background: #6add89;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(128, 232, 155, 0.4);
}

.form__btn--enviado {
  background: #15803d;
  color: #fff;
}

/* ============================================================
   CTA FINAL
============================================================ */
/* ── Primera cita: qué esperar ── */
.pasos {
  background: #fff;
  padding: 4rem 0;
}

.pasos__titulo {
  text-align: center;
  font-weight: 900;
  color: #134e86;
  letter-spacing: -0.3px;
  font-size: var(--text-section-title);
  margin-bottom: 2.25rem;
}

.pasos__lista {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  counter-reset: none;
}

.pasos__item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: 1.4rem 1.4rem 1.5rem;
  border-radius: 24px;
  background: #f3f8ff;
  border: 2px solid #e3efff;
}

.pasos__num {
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #134e86;
  color: #80e89b;
  font-weight: 900;
  font-size: 1.15rem;
}

.pasos__item h3 {
  font-weight: 800;
  color: #134e86;
  font-size: var(--text-card-title, 1.1rem);
  margin-bottom: 0.3rem;
}

.pasos__item p {
  color: #4b5b70;
  font-size: var(--text-small);
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 860px) {
  .pasos__lista { grid-template-columns: 1fr; }
}

.cta-final {
  background: #8ec5ff;
  padding: 4rem 0;
}

.cta-final__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.cta-final__inner h2 {
  font-weight: 900;
  color: #134e86;
  margin-bottom: 0.5rem;
  letter-spacing: -0.3px;
  font-size: var(--text-section-title);
}

.cta-final__inner p {
  color: #134e86;
  font-size: var(--text-body);
}

.cta-final__btns {
  display: flex;
  gap: 1rem;
  flex-shrink: 0;
}

.cta-final__btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  padding: 0.85rem 1.75rem;
  border-radius: 999px;
  text-decoration: none;
  transition: all 0.2s;
  font-size: var(--text-body);
}

.cta-final__btn--fb {
  background: #134e86;
  color: #fff;
}

.cta-final__btn--fb:hover {
  background: #0d3560;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(19, 78, 134, 0.35);
}

.cta-final__btn--ig {
  background: rgba(255, 255, 255, 0.55);
  color: #134e86;
  border: 2px solid rgba(255, 255, 255, 0.8);
}

.cta-final__btn--ig:hover {
  background: #fff;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(19, 78, 134, 0.2);
}

/* ============================================================
   RESPONSIVE
============================================================ */
@media (max-width: 1024px) {
  .formulario__inner { grid-template-columns: 1fr; }
  .cta-final__inner  { flex-direction: column; text-align: center; }
  .cta-final__btns   { justify-content: center; }
}

@media (max-width: 1024px) {
  .formulario__content > p { margin-bottom: 1.25rem; }
}

@media (max-width: 768px) {
  .hero-ct__inner        { padding: 0 1.5rem; }
  .hero-ct               { padding-bottom: 3rem; }
  .form__row             { grid-template-columns: 1fr; }
  .info__items           { grid-template-columns: 1fr 1fr; grid-auto-rows: auto; }
  .formulario__form      { padding: 1.5rem; }
}
</style>
