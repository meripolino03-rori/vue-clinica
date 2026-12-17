<template>
  <main>

    <!-- HERO -->
    <section class="hero" ref="heroRef" @pointermove="onPointer" @pointerleave="resetPointer">
      <div class="hero__glow" aria-hidden="true"></div>
      <div class="hero__inner">
        <div class="hero__content">
          <h1 class="hero__title hero-in" style="--d: 0.05s">Tu sonrisa lo dice todo y nosotros la cuidamos</h1>
          <p class="hero__subtitle hero-in" style="--d: 0.2s">
            Atención odontológica especializada para niños y adultos en Huánuco.
            Profesionales capacitados y tecnología moderna para que sonrías con confianza.
          </p>
          <div class="hero__actions hero-in" style="--d: 0.35s">
            <RouterLink to="/nosotros" class="hero__link-secondary">Conoce a nuestro equipo <i class="bi bi-arrow-right" aria-hidden="true"></i></RouterLink>
          </div>
          <ul class="hero__benefits">
            <li v-for="(b, i) in beneficios" :key="b" class="hero-in" :style="{ '--d': `${0.45 + i * 0.08}s` }">
              <i class="bi bi-check-lg" aria-hidden="true"></i> {{ b }}
            </li>
          </ul>
          <p class="hero__location-tag hero-in" style="--d: 0.85s">
            <i class="bi bi-geo-alt-fill" aria-hidden="true"></i> Cuidando la salud bucal de las familias huanuqueñas
          </p>
        </div>

        <div class="hero__img-right">
          <!-- Foto con parallax (scroll) y profundidad (cursor) -->
          <div class="hero__media">
            <img src="@/assets/images/hero-clinica.webp" alt="Odontóloga atendiendo a una paciente en la Clínica Dental San Martín de Porres" fetchpriority="high" />
          </div>

          <!-- Elementos flotantes -->
          <div class="hero__floats" aria-hidden="true">
            <div class="float-card float-card--scan" style="--depth: 26; --f-delay: 0s">
              <div class="float-card__tooth"><ToothScan /></div>
              <div>
                <strong>Diagnóstico digital</strong>
                <span>Evaluación precisa y personalizada</span>
              </div>
            </div>

            <div class="float-card float-card--care" style="--depth: 40; --f-delay: -2s">
              <span class="float-card__icon"><i class="bi bi-shield-check"></i></span>
              <div>
                <strong>Atención sin dolor</strong>
                <span>Niños y adultos</span>
              </div>
            </div>

            <div class="float-card float-card--years" style="--depth: 18; --f-delay: -4s">
              <strong class="float-card__num">+10</strong>
              <span>años cuidando sonrisas en Huánuco</span>
            </div>

            <span class="float-spark float-spark--1"></span>
            <span class="float-spark float-spark--2"></span>
            <span class="float-spark float-spark--3"></span>
          </div>
        </div>
      </div>
    </section>

    <!-- SEGMENTACIÓN -->
    <section class="segmento">
      <div class="container">
        <h2 class="segmento__title">¿Para quién es nuestra atención?</h2>
        <p class="segmento__sub">Cada sonrisa tiene una historia única. Por eso creamos experiencias distintas para los más pequeños y para quienes buscan recuperar su confianza al sonreír.</p>
        <div class="segmento__cards">
          <div class="scard scard--kids">
            <div class="scard__content">
              <span class="scard__badge"><img loading="lazy" decoding="async" src="@/assets/images/diente-icono.webp" alt="" aria-hidden="true" class="custom-icon"> Para niños</span>
              <h3>Odontología para los más pequeños</h3>
              <p>Hacemos que cada visita sea tranquila y divertida, con atención especializada para los más pequeños.</p>
              <ul class="scard__list">
                <li><i class="bi bi-check-lg"></i> Odontopediatría especializada</li>
                <li><i class="bi bi-check-lg"></i> Ambiente 100% amigable</li>
                <li><i class="bi bi-check-lg"></i> Prevención desde temprana edad</li>
              </ul>
              <RouterLink to="/servicios/infantil" class="scard__link">
                Ver más <i class="bi bi-arrow-right"></i>
              </RouterLink>
            </div>
            <div class="scard__img">
              <img loading="lazy" decoding="async" src="@/assets/images/nino.webp" alt="Niño sonriendo con dientes sanos" class="niño-img" />
            </div>
          </div>
          <div class="scard scard--adult">
            <div class="scard__content">
              <span class="scard__badge"><img loading="lazy" decoding="async" src="@/assets/images/diente-icono.webp" alt="" aria-hidden="true" class="custom-icon"> Para adultos</span>
              <h3>Vuelve a sonreír con tranquilidad</h3>
              <p>Atención clara, profesional y personalizada para cuidar tu sonrisa con confianza.</p>
              <ul class="scard__list">
                <li><i class="bi bi-check-lg"></i> Ortodoncia e implantes</li>
                <li><i class="bi bi-check-lg"></i> Blanqueamiento y estética</li>
                <li><i class="bi bi-check-lg"></i> Diagnóstico personalizado</li>
              </ul>
              <RouterLink to="/servicios/adultos" class="scard__link">
                Ver más <i class="bi bi-arrow-right"></i>
              </RouterLink>
            </div>
            <div class="scard__img">
              <img loading="lazy" decoding="async" src="@/assets/images/adulto.webp" alt="Adulto sonriendo tras su tratamiento dental" class="adulto-img" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PROCESO -->
    <section class="proceso">
      <div class="container">
        <div class="proceso__header">
          <h2>¿Cómo es el proceso de atención?</h2>
          <p>Te acompañamos en cada etapa para brindarte una atención segura, profesional y personalizada.</p>
        </div>
        <div class="proceso__cards">
          <div class="proceso__card" v-for="(s, i) in pasos" :key="s.titulo">
            <div class="proceso__num">0{{ i + 1 }}</div>
            <div class="step-icon-wrapper">
              <img loading="lazy" decoding="async" :src="s.imagen" :alt="s.titulo" class="step-icon" />
            </div>
            <h3>{{ s.titulo }}</h3>
            <p>{{ s.desc }}</p>
          </div>
        </div>
        <div class="cta-proceso">
          <div class="cta-proceso__content">
            <h3>¿Listo para cuidar tu sonrisa?</h3>
            <p class="cta-proceso__text">Tu nueva sonrisa puede comenzar hoy. Estamos listos para encontrar el tratamiento ideal para ti.</p>
          </div>
          <a :href="whatsappUrl" target="_blank" rel="noopener" class="cta-proceso__btn">
            <i class="bi bi-whatsapp" aria-hidden="true"></i> {{ CTA_TEXTO }}
          </a>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="faq">
      <div class="container faq__inner">
        <div class="faq__image">
          <img loading="lazy" decoding="async" src="@/assets/images/consulta-odontologica.webp" alt="Consulta odontológica en la Clínica Dental San Martín de Porres" />
        </div>
        <div class="faq__content">
          <span class="faq__tag">Preguntas Frecuentes</span>
          <h2 class="faq__title">Resolvemos tus dudas antes de tu cita</h2>
          <div class="faq__item" v-for="(item, i) in faqs" :key="i">
            <button class="faq__question" @click="item.open = !item.open">
              <span>{{ item.pregunta }}</span>
              <i class="bi" :class="item.open ? 'bi-dash-circle' : 'bi-plus-circle'"></i>
            </button>
            <transition name="faq-slide">
              <div v-if="item.open" class="faq__answer">{{ item.respuesta }}</div>
            </transition>
          </div>
        </div>
      </div>
    </section>

  </main>
</template>

<script setup>
import { SITE, waLink, CTA_TEXTO } from '@/config/site.js'
import { ref, onMounted, onUnmounted } from 'vue'
import ToothScan from '@/components/hero/ToothScan.vue'
import { RouterLink } from 'vue-router'
import agendaIcon   from '@/assets/images/diente-agenda.webp'
import escuchaIcon  from '@/assets/images/diente-escuchando.webp'
import sonrisaIcon  from '@/assets/images/diente-sonrisa.webp'

const whatsappUrl = waLink('Hola, quisiera agendar una cita en la clínica.')

// ── HERO: beneficios ──
const beneficios = [
  'Diagnóstico Personalizado',
  'Ambiente Seguro y Cómodo',
  'Ubicación Céntrica en Huánuco',
  'Atención Profesional sin Dolor',
]

// ── HERO: parallax y profundidad ──
// Se escriben variables CSS (--px, --py, --scroll) en un solo requestAnimationFrame;
// el navegador anima solo transform (GPU), sin recalcular el diseño.
const heroRef = ref(null)
let raf = 0
let target = { x: 0, y: 0 }
let actual = { x: 0, y: 0 }
const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)')
const punteroFino = window.matchMedia('(hover: hover) and (pointer: fine)')

function onPointer(e) {
  if (movimientoReducido.matches || !punteroFino.matches) return
  const r = heroRef.value.getBoundingClientRect()
  target = { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 }
  loop()
}

function resetPointer() {
  target = { x: 0, y: 0 }
  loop()
}

function loop() {
  if (raf) return
  raf = requestAnimationFrame(function tick() {
    actual.x += (target.x - actual.x) * 0.08
    actual.y += (target.y - actual.y) * 0.08
    const el = heroRef.value
    if (el) {
      el.style.setProperty('--px', actual.x.toFixed(4))
      el.style.setProperty('--py', actual.y.toFixed(4))
    }
    if (Math.abs(target.x - actual.x) > 0.001 || Math.abs(target.y - actual.y) > 0.001) {
      raf = requestAnimationFrame(tick)
    } else {
      raf = 0
    }
  })
}

let scrollRaf = 0
const pantallaGrande = window.matchMedia('(min-width: 769px)')
function onScroll() {
  if (scrollRaf || movimientoReducido.matches || !pantallaGrande.matches) return
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0
    const y = Math.min(window.scrollY, window.innerHeight)
    heroRef.value?.style.setProperty('--scroll', y.toFixed(1))
  })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(raf)
  cancelAnimationFrame(scrollRaf)
})

const pasos = [
  { imagen: agendaIcon,  titulo: 'Agenda tu cita',             desc: 'Contáctanos por WhatsApp o teléfono y elige el horario que mejor se adapte a ti.' },
  { imagen: escuchaIcon, titulo: 'Te escuchamos y evaluamos',  desc: 'Examinamos tu salud bucal y te explicamos cada opción de tratamiento.' },
  { imagen: sonrisaIcon, titulo: 'Transforma tu sonrisa',      desc: 'Iniciamos tu tratamiento para ayudarte a lograr los resultados que deseas.' },
]

const faqs = ref([
  { pregunta: '¿Cómo agendo mi cita?',            respuesta: 'Contáctanos por WhatsApp o teléfono y programa tu atención en el horario que mejor se adapte a ti.', open: false },
  { pregunta: '¿Qué sucede en la primera consulta?', respuesta: 'Realizamos una evaluación completa para conocer el estado de tu salud bucal.', open: false },
  { pregunta: '¿Recibiré un diagnóstico?',         respuesta: 'Sí. Te explicaremos los hallazgos y las opciones de tratamiento más adecuadas para ti.', open: false },
  { pregunta: '¿Cuándo inicio mi tratamiento?',    respuesta: 'Una vez aprobado el plan, podrás comenzar tu tratamiento con el acompañamiento de nuestros especialistas.', open: false },
  { pregunta: '¿Cuál es el resultado?',            respuesta: 'Una sonrisa más saludable, funcional y estética para mejorar tu bienestar y confianza.', open: false },
])
</script>

<style scoped>
/* ============================================================
   HERO
============================================================ */
.hero {
  background: #134e86;
  overflow: hidden;
  min-height: 90vh;
  display: flex;
  align-items: stretch;
  margin-top: calc(-1 * var(--navbar-height));
  padding-top: var(--navbar-height);
}

.hero__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  width: 100%;
  max-width: 100%;
  min-height: 90vh;
}

.hero__content {
  padding: 6rem 3rem 4rem 4rem;
  max-width: 640px;
  margin-left: max(4rem, calc((100vw - 1400px) / 2));
}

.hero__title {
  font-weight: 900;
  color: #fff;
  line-height: 1.1;
  margin-bottom: 1.15rem;
  letter-spacing: -1px;
  transform: translateY(-2rem);
}

.hero__subtitle {
  color: rgba(255,255,255,0.8);
  line-height: 1.7;
  margin-bottom: 2rem;
  max-width: 420px;
}

.hero__actions {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.hero__btn--primary,
.hero__btn--secondary {
  padding: 0.7rem 2rem;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s;
  min-width: 180px;
  justify-content: center;
}

.hero__btn--primary {
  background: #80e89b;
  color: #134e86;
  border: 1px solid rgba(255,255,255,0.45);
  box-shadow: inset 0 2px 4px rgba(255,255,255,0.45),
              inset 0 -2px 4px rgba(0,0,0,0.05),
              0 6px 20px rgba(0,0,0,0.10);
}

.hero__btn--primary:hover {
  background: #6add89;
  transform: translateY(-2px);
}

.hero__link-secondary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #fff;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 4px;
  padding: 0.7rem 0.5rem;
}

.hero__link-secondary:hover { color: #80e89b; }

.hero__benefits {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
  color: #fff;
}

.hero__benefits li {
  display: flex;
  align-items: center;
  gap: 6px;
}

.hero__benefits li i { color: #80e89b; font-weight: 700; }

.hero__location-tag {
  font-weight: 700;
  color: #80e89b;
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 2rem;
}

.hero__img-right {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 560px;
  overflow: hidden;
}

.hero__img-right::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 200px;
  height: 100%;
  background: linear-gradient(to right, #134e86, transparent);
  z-index: 1;
}

.hero__img-right img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

/* ============================================================
   HERO · ANIMACIONES Y PROFUNDIDAD
============================================================ */
.hero {
  position: relative;
  --px: 0;        /* posición del cursor (-0.5 a 0.5) */
  --py: 0;
  --scroll: 0;    /* px desplazados */
}

/* Luz suave que sigue al cursor */
.hero__glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    600px circle at calc(30% + var(--px) * 40%) calc(45% + var(--py) * 40%),
    rgba(128, 232, 155, 0.10),
    transparent 60%
  );
  z-index: 0;
}

.hero__inner { position: relative; z-index: 1; }

/* Entrada: Fade In Up escalonado (usa la propiedad translate
   para no interferir con otros transform existentes) */
.hero-in {
  opacity: 0;
  translate: 0 26px;
  animation: hero-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0s) forwards;
}

@keyframes hero-in {
  to { opacity: 1; translate: 0 0; }
}

/* Foto: parallax al hacer scroll + inclinación al mover el cursor */
.hero__media {
  position: absolute;
  inset: -6% -3%;
  transform:
    translate3d(calc(var(--px) * -18px), calc(var(--scroll) * 0.08px + var(--py) * -14px), 0)
    scale(1.06);
  will-change: transform;
  animation: hero-media-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes hero-media-in {
  from { opacity: 0; scale: 1.08; }
  to   { opacity: 1; scale: 1; }
}

.hero__img-right::after {
  /* viñeta inferior para dar profundidad y leer las tarjetas */
  content: '';
  position: absolute;
  inset: auto 0 0 0;
  height: 40%;
  background: linear-gradient(to top, rgba(13, 53, 96, 0.45), transparent);
  z-index: 1;
  pointer-events: none;
}

/* Elementos flotantes */
.hero__floats {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
}

.float-card {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.85rem 1.1rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(12px) saturate(1.4);
  -webkit-backdrop-filter: blur(12px) saturate(1.4);
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0 18px 40px rgba(13, 53, 96, 0.25);
  color: #134e86;
  /* profundidad según el cursor: cada tarjeta se mueve distinto */
  translate: calc(var(--px) * var(--depth) * 1px) calc(var(--py) * var(--depth) * 1px);
  opacity: 0;
  animation:
    float-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards,
    float-y 6s ease-in-out infinite;
  animation-delay: calc(0.9s + var(--i, 0) * 0.15s), var(--f-delay, 0s);
}

.float-card strong { display: block; font-weight: 900; font-size: 0.95rem; line-height: 1.2; }
.float-card span   { display: block; font-size: 0.8rem; color: #3f5f80; line-height: 1.35; }

/* Solo opacity / scale / transform → animaciones en GPU, sin recalcular el diseño */
@keyframes float-in {
  from { opacity: 0; scale: 0.94; }
  to   { opacity: 1; scale: 1; }
}

@keyframes float-y {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-10px); }
}

.float-card--scan  { --i: 0; left: 12%; bottom: 14%; max-width: 270px; }
.float-card--care  { --i: 1; right: 6%; top: 16%; }
.float-card--years { --i: 2; right: 8%; bottom: 30%; flex-direction: column; align-items: flex-start; gap: 0; max-width: 170px; }

.float-card__tooth {
  width: 58px;
  height: 66px;
  flex-shrink: 0;
  background: linear-gradient(160deg, #0f3a6a, #134e86);
  border-radius: 14px;
  padding: 6px;
  box-shadow: inset 0 0 18px rgba(142, 197, 255, 0.35);
}

.float-card__icon {
  width: 42px !important;
  height: 42px;
  border-radius: 50%;
  background: #80e89b;
  color: #134e86 !important;
  display: flex !important;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem !important;
  flex-shrink: 0;
}

.float-card__num {
  font-size: 1.9rem !important;
  line-height: 1 !important;
  color: #134e86;
  letter-spacing: -1px;
}

/* Chispas */
.float-spark {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #80e89b;
  box-shadow: 0 0 0 6px rgba(128, 232, 155, 0.18), 0 0 18px rgba(128, 232, 155, 0.8);
  translate: calc(var(--px) * 50px) calc(var(--py) * 50px);
  animation: spark 3.6s ease-in-out infinite;
}
.float-spark--1 { left: 30%; top: 30%; }
.float-spark--2 { right: 30%; top: 56%; width: 7px; height: 7px; animation-delay: -1.2s; }
.float-spark--3 { left: 46%; bottom: 8%; width: 6px; height: 6px; animation-delay: -2.4s; }

@keyframes spark {
  0%, 100% { opacity: 0.35; transform: scale(0.8); }
  50%      { opacity: 1; transform: scale(1.15); }
}

/* Enlace secundario interactivo */
.hero__link-secondary {
  position: relative;
  text-decoration: none !important;
  transition: color 0.25s ease;
}
.hero__link-secondary::after {
  content: '';
  position: absolute;
  left: 0.5rem;
  right: 0.5rem;
  bottom: 0.45rem;
  height: 2px;
  background: currentColor;
  transform-origin: left;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.hero__link-secondary:hover::after { transform: scaleX(0.4); transform-origin: right; }
.hero__link-secondary i { transition: transform 0.25s ease; }
.hero__link-secondary:hover i { transform: translateX(5px); }

/* Beneficios: pequeño realce al pasar el cursor */
.hero__benefits li { transition: transform 0.25s ease, color 0.25s ease; }
.hero__benefits li:hover { transform: translateX(4px); color: #80e89b; }

/* Movimiento reducido: todo visible, sin parallax ni flotación */
@media (prefers-reduced-motion: reduce) {
  .hero-in, .float-card, .hero__media { animation: none !important; opacity: 1 !important; translate: none !important; }
  .hero__media { transform: scale(1.02); }
  .float-spark { animation: none !important; translate: none; }
  .hero__glow { display: none; }
}

/* ============================================================
   SEGMENTACIÓN
============================================================ */
.segmento {
  background: #fffbf2;
  padding: 5rem 0 6rem; 
}

.segmento__title {
  font-weight: 900;
  color: #134e86;
  line-height: 1.2;
  margin-bottom: 1rem;
  letter-spacing: -0.5px;
  text-align: center;
}

.segmento__sub {
  color: #134e86;
  margin-bottom: 3rem;
  line-height: 1.6;
  max-width: 760px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
}

.segmento__cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

.scard {
  position: relative;
  min-height: 320px;
  padding: 2.5rem;
  border-radius: 20px 60px 20px 20px;
  overflow: hidden;
  display: flex;
  align-items: flex-start;
  transition: transform 0.3s ease;
}

.scard:hover { transform: translateY(-5px); }
.scard--kids  { background: #498cd0; }
.scard--adult { background: #134e86; }

.scard__content {
  width: 75%;
  z-index: 2;
  position: relative;
  color: #fff;
}

.scard__badge {
  display: inline-flex;
  align-items: center;
  background: linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.15) 100%);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255,255,255,0.30);
  box-shadow: 0 8px 24px rgba(0,0,0,0.08),
              inset 0 1px 1px rgba(255,255,255,0.6),
              inset 0 -1px 1px rgba(255,255,255,0.15);
  color: #fff;
  font-weight: 800;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
  white-space: nowrap;
}

.scard__content h3 {
  font-weight: 800;
  margin-bottom: 0.75rem;
  line-height: 1.2;
}

.scard__content p {
  line-height: 1.6;
  opacity: 0.9;
  margin-bottom: 1.25rem;
}

.scard__list {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1.25rem;
}

.scard__list li {
  display: flex;
  align-items: center;
  gap: 6px;
  color: rgba(255,255,255,0.85);
}

.scard__list li i { color: #80e89b; flex-shrink: 0; }

.scard__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #80e89b;
  color: #134e86;
  padding: 0.5rem 1.1rem;
  border-radius: 999px;
  font-weight: 800;
  text-decoration: none;
  transition: all 0.2s;
}

.scard__link:hover {
  background: #6add89;
  transform: translateX(4px);
}

.scard__img {
  position: absolute;
  right: 0; bottom: 0;
  width: 45%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
}

.scard__img img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: bottom right;
}

.adulto-img {
  transform: scale(1.23);
  transform-origin: bottom left;
}

/* ============================================================
   PROCESO
============================================================ */
.proceso {
  background: #8ec5ff;
  padding: 5rem 0;
}

.proceso__header {
  text-align: center;
  max-width: 600px;
  margin: 0 auto 2.5rem;
}

.proceso__header h2 {
  font-weight: 900;
  color: #134e86;
  margin-bottom: 1rem;
  letter-spacing: -0.5px;
}

.proceso__header p {
  color: #134e86;
  line-height: 1.7;
}

.proceso__cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.proceso__card {
  background: #f4f1eb;
  border-radius: 30px;
  border: 1px solid rgba(255,255,255,0.7);
  box-shadow: 0 15px 35px rgba(0,0,0,0.06),
              inset 0 1px 1px rgba(255,255,255,0.9),
              inset 0 -1px 1px rgba(255,255,255,0.4);
  padding: 1.5rem;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease;
}

.proceso__card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(32,95,165,0.12);
}

.proceso__num {
  position: absolute;
  top: 1.25rem; left: 1.25rem;
  font-size: 2.8rem;
  font-weight: 800;
  color: #80e89b;
  line-height: 1;
}

.proceso__card h3 {
  font-weight: 800;
  color: #134e86;
  margin-bottom: 0.75rem;
  text-align: center;
}

.proceso__card p {
  color: #134e86;
  line-height: 1.7;
  text-align: center;
}

.step-icon {
  width: 190px;
  height: auto;
  display: block;
  margin: 0 auto 1.25rem;
  filter: drop-shadow(0 12px 24px rgba(32,95,165,0.12))
          drop-shadow(0 4px 10px rgba(255,255,255,0.15));
  transition: transform 0.3s;
}

.proceso__card:hover .step-icon { transform: scale(1.05); }

.cta-proceso {
  margin: 2.5rem 0 0;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  background: linear-gradient(135deg, #1f568f, #134e86);
  border-radius: 24px;
  box-shadow: 0 12px 30px rgba(19,78,134,0.12);
}

.cta-proceso__content {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 2.5rem;
}

.cta-proceso h3 {
  min-width: 280px;
  margin: 0;
  color: #fff;
  font-weight: 700;
  line-height: 1.15;
}

.cta-proceso__text {
  max-width: 420px;
  margin: 0;
  color: rgba(255,255,255,0.9);
  line-height: 1.6;
}

.cta-proceso__btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0.85rem 1.75rem;
  border-radius: 999px;
  background: #80e89b;
  color: #134e86;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 1px solid rgba(255,255,255,0.45);
  box-shadow: inset 0 2px 4px rgba(255,255,255,0.45),
              inset 0 -2px 4px rgba(0,0,0,0.05),
              0 6px 20px rgba(0,0,0,0.10);
  position: relative;
  overflow: hidden;
  animation: pulse-glow 3s infinite ease-in-out;
}

@keyframes pulse-glow {
  0% {
    transform: scale(1);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.10);
  }
  50% {
    transform: scale(1.03); /* Se agranda un 3% */
    box-shadow: 0 8px 25px rgba(128, 232, 155, 0.4); /* Resplandor verde */
  }
  100% {
    transform: scale(1);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.10);
  }
}

.cta-proceso__btn:hover {
  animation: none;
  background: #6add89;
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 8px 25px rgba(128,232,155,0.4);
}

/* ============================================================
   FAQ
============================================================ */
.faq {
  background: #0d4d8b;
  padding: 5rem 0;
}

.faq__inner {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 3rem;
  align-items: start;
}

.faq__image img {
  width: 100%;
  border-radius: 24px;
  object-fit: cover;
  object-position: top;
  max-height: 410px;
  display: block;
}

.faq__tag {
  display: inline-block;
  color: #80e89b;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 0.75rem;
}

.faq__title {
  font-weight: 900;
  color: #fff;
  line-height: 1.2;
  margin-bottom: 2rem;
  letter-spacing: -0.5px;
}

.faq__item { margin-bottom: 0.75rem; }

.faq__question {
  width: 100%;
  background: transparent;
  border: 2px solid rgba(255,255,255,0.3);
  border-radius: 999px;
  padding: 0.875rem 1.25rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;
  gap: 1rem;
  font-family: inherit;
}

.faq__question:hover {
  background: rgba(255,255,255,0.08);
  border-color: #fff;
}

.faq__answer {
  margin-top: 0.5rem;
  padding: 1.25rem 1.5rem;
  border-radius: 16px;
  background: rgba(255,255,255,0.08);
  color: #d7e9ff;
  line-height: 1.7;
}

.faq-slide-enter-active,
.faq-slide-leave-active { transition: all 0.25s ease; }
.faq-slide-enter-from,
.faq-slide-leave-to { opacity: 0; transform: translateY(-8px); }

/* ============================================================
   RESPONSIVE
============================================================ */
@media (max-width: 1024px) {
  .hero__content { padding: 4rem 2rem; margin-left: 0; }
  .float-card--scan  { left: 6%; bottom: 8%; }
  .float-card--years { display: none; }
  .hero__title   { font-size: 2.25rem; }
  .faq__inner    { grid-template-columns: 1fr 1fr; gap: 2rem; }
  .cta-proceso   { flex-direction: column; text-align: center; gap: 1.5rem; }
  .cta-proceso__content { flex-direction: column; align-items: center; gap: 0.5rem; }
  .cta-proceso h3 { min-width: auto; }
}

@media (max-width: 768px) {
  .hero__inner           { grid-template-columns: 1fr; min-height: auto; }
  .hero__img-right       { width: auto; min-height: 320px; margin: 0 1.25rem 2.5rem; border-radius: 24px; }
  .hero__media           { transform: scale(1.04); }   /* sin parallax de scroll en móvil */
  .hero__actions         { align-items: flex-start !important; }
  .hero__img-right::before { display: none; }
  .float-card            { padding: 0.65rem 0.8rem; border-radius: 14px; }
  .float-card--scan      { left: 4%; bottom: 6%; max-width: 230px; }
  .float-card--care      { right: 4%; top: 6%; }
  .float-card--years     { display: none; }
  .float-card__tooth     { width: 44px; height: 50px; }
  .hero__title           { font-size: 1.85rem; }
  .hero__content         { padding: 3rem 1.5rem; margin-left: 0; max-width: 100%; }
  .hero__actions         { flex-direction: column; align-items: stretch; }
  .hero__btn--primary,
  .hero__btn--secondary  { width: 100%; justify-content: center; }
  .hero__benefits        { grid-template-columns: 1fr; }
  .segmento__cards       { grid-template-columns: 1fr; }
  .segmento__title       { font-size: 1.75rem; }
  .proceso__cards        { grid-template-columns: 1fr; }
  .faq__inner            { grid-template-columns: 1fr; }
  .faq__image            { display: none; }
}

/* ============================================================
   TIPOGRAFÍA
============================================================ */
.hero__title             { font-size: var(--text-hero-title); }
.hero__subtitle          { font-size: var(--text-body-lg); }
.hero__benefits          { font-size: var(--text-small); }
.hero__location-tag      { font-size: var(--text-small); }
.hero__btn--primary,
.hero__btn--secondary    { font-size: var(--text-btn); }
.scard__badge            { font-size: var(--text-badge); }
.scard__content h3       { font-size: var(--text-card-title); }
.scard__content p        { font-size: var(--text-body); }
.scard__list li          { font-size: var(--text-small); }
.scard__link             { font-size: var(--text-small); }
.segmento__title         { font-size: var(--text-section-title); }
.segmento__sub           { font-size: var(--text-body); }
.proceso__header h2      { font-size: var(--text-section-title); }
.proceso__header p       { font-size: var(--text-body); }
.proceso__card h3        { font-size: var(--text-card-title); }
.proceso__card p         { font-size: var(--text-body); }
.cta-proceso h3          { font-size: var(--text-section-title); }
.cta-proceso__text       { font-size: var(--text-body); }
.cta-proceso__btn        { font-size: var(--text-body); }
.faq__tag                { font-size: var(--text-badge); }
.faq__title              { font-size: var(--text-section-title); }
.faq__question           { font-size: var(--text-body); }
.faq__answer             { font-size: var(--text-body); }
</style>