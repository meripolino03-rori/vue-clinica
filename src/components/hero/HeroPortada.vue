<template>
  <!-- Portada interactiva (basada en el diseño "Portada interactiva San Martín de Porres") -->
  <section
    ref="heroRef"
    class="hp"
    aria-labelledby="hp-title"
    @pointermove="onPointer"
    @pointerleave="resetPointer"
  >
    <!-- Fondo: luz que sigue al cursor y manchas de color -->
    <div class="hp__spot" aria-hidden="true"></div>
    <div class="hp__blob hp__blob--green" aria-hidden="true"></div>
    <div class="hp__blob hp__blob--blue" aria-hidden="true"></div>

    <div class="hp__inner">
      <p class="hp__eyebrow hp-in" style="--d: 0.05s">ODONTOLOGÍA PARA NIÑOS Y ADULTOS • HUÁNUCO</p>

      <h1 id="hp-title" class="hp__title hp-in" style="--d: 0.15s">
        Tu sonrisa lo dice todo.<br />Nosotros la cuidamos.
      </h1>

      <p class="hp__lead hp-in" style="--d: 0.3s">
        Atención dental cálida para los más pequeños y tecnología moderna para toda la familia,
        sin miedo y sin dolor.
      </p>

      <!-- Escenario: mascota + tarjetas flotantes -->
      <div class="hp__stage hp-in" style="--d: 0.45s">
        <div class="hp__mascot-area">
          <div class="hp__halo" aria-hidden="true"></div>
          <svg class="hp__orbit" viewBox="0 0 420 420" aria-hidden="true">
            <circle cx="210" cy="210" r="196" fill="none" stroke="#BFE3FF" stroke-width="1.5" stroke-dasharray="4 10" opacity=".8" />
            <circle cx="210" cy="14" r="6" fill="#86EFAC" />
            <circle cx="406" cy="210" r="4" fill="#FFFFFF" />
            <circle cx="40" cy="300" r="5" fill="#FFE68A" />
          </svg>
          <div class="hp__shadow" aria-hidden="true"></div>

          <div class="hp__tilt">
            <div class="hp__float">
              <img
                src="@/assets/images/mascota-diente.webp"
                alt="Mascota de la clínica: un diente sonriente con audífonos"
                class="hp__mascot"
                width="380"
                height="367"
                fetchpriority="high"
              />
            </div>
          </div>

          <div class="hp__bubble-wrap hp-depth" style="--depth: 46">
            <a :href="whatsappUrl" target="_blank" rel="noopener" class="hp__bubble hp__float2">
              ¡Hola!<br /><span>¿Agendamos tu cita?</span>
            </a>
          </div>

          <svg class="hp__spark hp__spark--1" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="#86EFAC" /></svg>
          <svg class="hp__spark hp__spark--2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="#FFE68A" /></svg>
        </div>

        <!-- Tarjeta niños -->
        <div class="hp__card-wrap hp__card-wrap--kids hp-depth" style="--depth: 46">
          <RouterLink to="/servicios/infantil" class="hp__card hp__card--light hp__float">
            <span class="hp__card-icon hp__card-icon--yellow" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B2E5C" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M8 14c1 1.5 2.4 2.2 4 2.2s3-.7 4-2.2" /><circle cx="9" cy="10" r=".8" fill="#0B2E5C" /><circle cx="15" cy="10" r=".8" fill="#0B2E5C" /></svg>
            </span>
            <span class="hp__card-text">
              <strong>Para los peques</strong>
              <span>Odontopediatría sin miedo</span>
            </span>
          </RouterLink>
        </div>

        <!-- Tarjeta adultos -->
        <div class="hp__card-wrap hp__card-wrap--adults hp-depth" style="--depth: 38">
          <RouterLink to="/servicios/adultos" class="hp__card hp__card--dark hp__float2">
            <span class="hp__card-icon hp__card-icon--light" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B2E5C" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M7.6 8.4l2.4.7M16.4 8.4l-2.4.7" /><circle cx="9" cy="10.6" r=".8" fill="#0B2E5C" /><circle cx="15" cy="10.6" r=".8" fill="#0B2E5C" /><path d="M9 15.4h6" /></svg>
            </span>
            <span class="hp__card-text">
              <strong>Para adultos</strong>
              <span>Estética, ortodoncia e implantes</span>
            </span>
          </RouterLink>
        </div>

        <!-- Indicador de citas -->
        <div class="hp__pill-wrap hp-depth" style="--depth: 46">
          <div class="hp__pill hp__float">
            <span class="hp__dot" aria-hidden="true"></span>Citas disponibles hoy
          </div>
        </div>
      </div>

      <!-- Llamada a la acción -->
      <a
        :href="whatsappUrl"
        target="_blank"
        rel="noopener"
        class="hp__cta hp-in"
        style="--d: 0.6s"
        @click="trackEvent('whatsapp_click', { ubicacion: 'portada' })"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.3z" /><path d="M9 9.5c.3 2.6 2.4 4.8 5 5.3l1.2-1.3 2 .9" /></svg>
        Agenda tu cita por WhatsApp
      </a>

      <!-- Contador -->
      <div class="hp__counter hp-in" style="--d: 0.75s">
        <p class="hp__counter-num">+{{ contadorTexto }}</p>
        <p class="hp__counter-label">sonrisas cuidadas<br />en Huánuco</p>
      </div>

      <p class="hp__tags hp-in" style="--d: 0.85s">NIÑOS&nbsp; / &nbsp;ADULTOS&nbsp; / &nbsp;ORTODONCIA&nbsp; / &nbsp;IMPLANTES</p>

      <!-- Indicador de scroll -->
      <div class="hp__scroll hp-in" style="--d: 0.95s">
        <svg class="hp__scroll-ring" viewBox="0 0 130 130" aria-hidden="true">
          <defs><path id="hp-circ" d="M65 65 m-52 0 a52 52 0 1 1 104 0 a52 52 0 1 1 -104 0" /></defs>
          <text font-size="12" font-weight="700" fill="#FFFFFF"><textPath href="#hp-circ" textLength="322" lengthAdjust="spacing">DESLIZA PARA EXPLORAR • DESCUBRE MÁS •</textPath></text>
        </svg>
        <button type="button" class="hp__scroll-btn" aria-label="Bajar a la siguiente sección" @click="bajar">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M6 14l6 6 6-6" /></svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { waLink } from '@/config/site.js'
import { trackEvent } from '@/composables/useConsent.js'

const whatsappUrl = waLink('Hola, quisiera agendar una cita en la clínica.')

// ⚠️ Pon aquí el número real de pacientes atendidos
const SONRISAS = 1500

const heroRef = ref(null)
const contadorTexto = ref(SONRISAS.toLocaleString('es-PE'))

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
const punteroFino = window.matchMedia('(hover: hover) and (pointer: fine)')

// ── Cursor: escribe variables CSS en un requestAnimationFrame con suavizado ──
let raf = 0
let target = { x: 0, y: 0 }
const actual = { x: 0, y: 0 }

function onPointer(e) {
  if (reduce.matches || !punteroFino.matches) return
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
    actual.x += (target.x - actual.x) * 0.09
    actual.y += (target.y - actual.y) * 0.09
    const el = heroRef.value
    if (el) {
      el.style.setProperty('--x', actual.x.toFixed(4))
      el.style.setProperty('--y', actual.y.toFixed(4))
    }
    const sigue = Math.abs(target.x - actual.x) > 0.001 || Math.abs(target.y - actual.y) > 0.001
    raf = sigue ? requestAnimationFrame(tick) : 0
  })
}

// ── Contador animado (0 → SONRISAS) cuando la portada es visible ──
let rafContador = 0
function animarContador() {
  if (reduce.matches) return
  let inicio = null
  const paso = t => {
    if (!inicio) inicio = t
    const p = Math.min(1, (t - inicio) / 1800)
    contadorTexto.value = Math.round(SONRISAS * (1 - Math.pow(1 - p, 3))).toLocaleString('es-PE')
    if (p < 1) rafContador = requestAnimationFrame(paso)
  }
  contadorTexto.value = '0'
  setTimeout(() => { rafContador = requestAnimationFrame(paso) }, 700)
}

function bajar() {
  const sig = heroRef.value?.nextElementSibling
  sig?.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' })
}

onMounted(animarContador)
onUnmounted(() => {
  cancelAnimationFrame(raf)
  cancelAnimationFrame(rafContador)
})
</script>

<style scoped>
/* ============================================================
   CONTENEDOR
============================================================ */
.hp {
  --x: 0;
  --y: 0;
  position: relative;
  overflow: hidden;
  /* Misma altura que la portada anterior: 90% de la pantalla (incluye el navbar) */
  min-height: 90vh;
  margin-top: calc(-1 * var(--navbar-height));
  padding-top: var(--navbar-height);
  /* Tamaño de la mascota según el alto de la pantalla (todo el escenario escala con él) */
  --m: clamp(170px, calc(36vh - 40px), 380px);
  color: #fff;
  background: radial-gradient(120% 90% at 50% 15%, #3F84D4 0%, #1F5FAE 45%, #0E3D7A 100%);
  isolation: isolate;
}

.hp__inner {
  position: relative;
  max-width: 1440px;
  margin: 0 auto;
  padding: 2.5vh 6rem 2vh;
  min-height: calc(90vh - var(--navbar-height));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

/* ============================================================
   FONDO
============================================================ */
.hp__spot {
  position: absolute;
  width: 640px;
  height: 640px;
  border-radius: 50%;
  left: calc(50% + var(--x) * 100%);
  top: calc(45% + var(--y) * 100%);
  translate: -50% -50%;
  background: radial-gradient(circle, rgba(170, 215, 255, 0.35) 0%, rgba(170, 215, 255, 0) 65%);
  pointer-events: none;
  z-index: -1;
}

.hp__blob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: -1;
}

.hp__blob--green {
  left: -120px;
  top: 360px;
  width: 520px;
  height: 520px;
  background: rgba(74, 222, 128, 0.1);
  filter: blur(60px);
  transform: translate(calc(var(--x) * 30px), calc(var(--y) * 30px));
}

.hp__blob--blue {
  right: -140px;
  top: 80px;
  width: 560px;
  height: 560px;
  background: rgba(160, 205, 255, 0.22);
  filter: blur(70px);
  transform: translate(calc(var(--x) * -30px), calc(var(--y) * -30px));
}

/* ============================================================
   TEXTOS
============================================================ */
.hp__eyebrow {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #D6E8FF;
}

.hp__title {
  margin: 1vh 0 0;
  font-size: clamp(2.2rem, min(5.2vw, 7vh), 4.25rem);
  line-height: 1.06;
  font-weight: 900;
  letter-spacing: -0.02em;
  transform: translate(calc(var(--x) * -10px), calc(var(--y) * -6px));
}

.hp__lead {
  margin: 1.6vh 0 0;
  max-width: 720px;
  font-size: clamp(1rem, 2.2vh, 1.25rem);
  line-height: 1.5;
  color: #E4F0FF;
}

/* ============================================================
   ESCENARIO (mascota + tarjetas)
============================================================ */
.hp__stage {
  position: relative;
  width: 100%;
  max-width: 1100px;
  height: calc(var(--m) * 1.105);
  margin-top: 3vh;
}

.hp__mascot-area {
  position: absolute;
  left: 50%;
  top: 0;
  width: calc(var(--m) * 1.368);
  height: calc(var(--m) * 1.105);
  margin-left: calc(var(--m) * -0.684);
  perspective: 900px;
}

.hp__halo {
  position: absolute;
  left: calc(var(--m) * 0.184);
  top: calc(var(--m) * 0.079);
  width: var(--m);
  height: var(--m);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(220, 240, 255, 0.55) 0%, rgba(220, 240, 255, 0) 68%);
}

.hp__orbit {
  position: absolute;
  left: calc(var(--m) * 0.13);
  top: calc(var(--m) * 0.026);
  width: calc(var(--m) * 1.105);
  height: calc(var(--m) * 1.105);
  animation: hp-gira 18s linear infinite;
}

.hp__shadow {
  position: absolute;
  left: calc(var(--m) * 0.395);
  top: calc(var(--m) * 1.03);
  width: calc(var(--m) * 0.58);
  height: calc(var(--m) * 0.058);
  border-radius: 50%;
  background: rgba(5, 25, 60, 0.35);
  filter: blur(10px);
}

/* Inclinación 3D del diente con el cursor */
.hp__tilt {
  position: absolute;
  inset: 0;
  transform:
    rotateY(calc(var(--x) * 22deg))
    rotateX(calc(var(--y) * -16deg))
    translate(calc(var(--x) * 14px), calc(var(--y) * 10px));
}

.hp__float {
  animation: hp-flota 6s ease-in-out infinite;
}

.hp__float2 {
  animation: hp-flota 7s ease-in-out 1.2s infinite;
}

.hp__tilt .hp__float {
  position: absolute;
  left: calc(var(--m) * 0.184);
  top: calc(var(--m) * 0.063);
  width: var(--m);
}

.hp__mascot {
  display: block;
  width: var(--m);
  height: auto;
  filter: drop-shadow(0 18px 30px rgba(5, 30, 70, 0.35));
}

/* Profundidad: cada tarjeta sigue al cursor con su propia intensidad */
.hp-depth {
  translate: calc(var(--x) * var(--depth) * 1px) calc(var(--y) * var(--depth) * 0.75px);
}

.hp__bubble-wrap {
  position: absolute;
  /* el globo termina justo antes de la cabeza de la mascota */
  left: calc(var(--m) * 0.2 - 175px);
  top: 0;
}

.hp__bubble {
  display: block;
  padding: 14px 20px;
  border-radius: 22px 22px 6px 22px;
  background: #fff;
  color: #0B2E5C;
  font-size: 1.06rem;
  font-weight: 800;
  line-height: 1.3;
  text-align: left;
  text-decoration: none;
  box-shadow: 0 14px 30px rgba(8, 40, 90, 0.25);
  transition: box-shadow 0.25s ease;
}

.hp__bubble span { font-weight: 600; font-size: 0.94rem; color: #33557F; }
.hp__bubble:hover { box-shadow: 0 18px 36px rgba(8, 40, 90, 0.35); color: #0B2E5C; }

.hp__spark {
  position: absolute;
  animation: hp-brillo 2.4s ease-in-out infinite;
}

.hp__spark--1 { left: calc(var(--m) * 0.08); top: calc(var(--m) * 0.5); width: 34px; height: 34px; }
.hp__spark--2 { right: calc(var(--m) * 0.05); top: calc(var(--m) * 0.66); width: 24px; height: 24px; animation-delay: 1.2s; }

/* Tarjetas */
.hp__card-wrap { position: absolute; top: calc(var(--m) * 0.42); }
.hp__card-wrap--kids { right: calc(50% + var(--m) * 0.55); }
.hp__card-wrap--adults { left: calc(50% + var(--m) * 0.55); }

.hp__card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 26px 18px 18px;
  border-radius: 22px;
  text-align: left;
  text-decoration: none;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transition: box-shadow 0.3s ease, background 0.3s ease;
}

.hp__card--light {
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 20px 40px rgba(8, 40, 90, 0.25);
  color: #0B2E5C;
}

.hp__card--dark {
  background: rgba(11, 46, 92, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 20px 40px rgba(8, 40, 90, 0.3);
  color: #fff;
}

.hp__card--light:hover { background: rgba(255, 255, 255, 0.95); box-shadow: 0 26px 48px rgba(8, 40, 90, 0.32); color: #0B2E5C; }
.hp__card--dark:hover { background: rgba(11, 46, 92, 0.72); box-shadow: 0 26px 48px rgba(8, 40, 90, 0.4); color: #fff; }

.hp__card-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.hp__card:hover .hp__card-icon { transform: rotate(-8deg) scale(1.06); }
.hp__card-icon--yellow { background: #FFD95A; }
.hp__card-icon--light { background: #E9F3FF; }

.hp__card-text { display: flex; flex-direction: column; gap: 2px; white-space: nowrap; }
.hp__card-text strong { font-size: 1.25rem; font-weight: 800; }
.hp__card-text span { font-size: 0.94rem; }
.hp__card--light .hp__card-text span { color: #33557F; }
.hp__card--dark .hp__card-text span { color: #D6E8FF; }

/* Indicador */
.hp__pill-wrap {
  position: absolute;
  left: calc(50% + var(--m) * 0.47);
  top: calc(var(--m) * 0.05);
}

.hp__pill {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  font-size: 0.94rem;
  font-weight: 700;
  white-space: nowrap;
}

.hp__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #4ADE80;
  animation: hp-pulso 2.2s ease-out infinite;
}

/* ============================================================
   CTA, CONTADOR, ETIQUETAS, SCROLL
============================================================ */
.hp__cta {
  position: relative;
  z-index: 2;
  margin-top: 2vh;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: clamp(50px, 6.6vh, 64px);
  padding: 0 36px;
  border-radius: 999px;
  background: #4ADE80;
  color: #0B2E5C;
  text-decoration: none;
  font-weight: 800;
  font-size: 1.25rem;
  box-shadow: 0 16px 36px rgba(8, 40, 90, 0.35);
  overflow: hidden;
  isolation: isolate;
  transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
}

.hp__cta::before {
  /* onda de atención */
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  z-index: -2;
  animation: hp-pulso 2.2s ease-out infinite;
}

.hp__cta::after {
  /* brillo que cruza al pasar el cursor */
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.6) 50%, transparent 70%);
  transform: translateX(-120%);
  transition: transform 0.7s ease;
}

.hp__cta:hover { transform: translateY(-2px) scale(1.03); background: #6EE7A0; color: #0B2E5C; box-shadow: 0 20px 44px rgba(8, 40, 90, 0.45); }
.hp__cta:hover::after { transform: translateX(120%); }
.hp__cta:active { transform: scale(0.98); }
.hp__cta:focus-visible { outline: 3px solid #FFE68A; outline-offset: 4px; }

.hp__counter {
  position: absolute;
  left: 6rem;
  bottom: 4vh;
  text-align: left;
}

.hp__counter-num {
  margin: 0;
  font-size: clamp(2.5rem, 6vh, 3.75rem);
  font-weight: 900;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.hp__counter-label {
  margin: 8px 0 0;
  font-size: 1.06rem;
  line-height: 1.4;
  color: #D6E8FF;
}

.hp__tags {
  margin: 0;
  padding-top: 2.2vh;
  font-size: 0.94rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #D6E8FF;
}

.hp__scroll {
  position: absolute;
  right: 6rem;
  bottom: 3vh;
  width: 130px;
  height: 130px;
}

.hp__scroll-ring {
  width: 130px;
  height: 130px;
  animation: hp-gira 18s linear infinite;
}

.hp__scroll-btn {
  position: absolute;
  left: 33px;
  top: 33px;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.7);
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.25s ease, transform 0.25s ease;
}

.hp__scroll-btn svg { animation: hp-baja 2s ease-in-out infinite; }
.hp__scroll-btn:hover { background: rgba(255, 255, 255, 0.15); transform: scale(1.06); }

/* ============================================================
   ANIMACIONES
============================================================ */
.hp-in {
  opacity: 0;
  translate: 0 26px;
  animation: hp-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0s) forwards;
}

/* elementos con translate propio: solo aparecen */
.hp__counter.hp-in, .hp__scroll.hp-in { translate: none; animation-name: hp-fade; }

@keyframes hp-in { to { opacity: 1; translate: 0 0; } }
@keyframes hp-fade { to { opacity: 1; } }
@keyframes hp-flota { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
@keyframes hp-gira { from { transform: rotate(0); } to { transform: rotate(360deg); } }
@keyframes hp-pulso {
  0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.55); }
  100% { box-shadow: 0 0 0 18px rgba(74, 222, 128, 0); }
}
@keyframes hp-brillo { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
@keyframes hp-baja { 0%, 100% { transform: translateY(-3px); } 50% { transform: translateY(4px); } }

@media (prefers-reduced-motion: reduce) {
  .hp-in { animation: none; opacity: 1; translate: none; }
  .hp__float, .hp__float2, .hp__orbit, .hp__scroll-ring, .hp__dot,
  .hp__spark, .hp__cta::before, .hp__scroll-btn svg { animation: none; }
  .hp__tilt, .hp__title, .hp-depth, .hp__blob { transform: none; translate: none; }
}

/* ============================================================
   RESPONSIVE
============================================================ */
@media (max-width: 1280px) {
  .hp__inner { padding-left: 3rem; padding-right: 3rem; }
  .hp__counter { left: 3rem; }
  .hp__scroll { right: 3rem; }
  .hp__card-wrap--kids { right: calc(50% + 190px); }
  .hp__card-wrap--adults { left: calc(50% + 190px); }
}

/* Tablet: las tarjetas pasan debajo de la mascota */
@media (max-width: 1100px) {
  .hp { min-height: auto; --m: 300px; }
  .hp__inner { min-height: auto; padding-top: 2.25rem; padding-bottom: 2.5rem; }
  .hp__stage {
    height: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }
  .hp__mascot-area {
    position: relative;
    left: auto;
    margin: 0 auto;
    flex-basis: 100%;
    max-width: 520px;
  }
  .hp__card-wrap { position: static; }
  .hp__pill-wrap { left: auto; right: 0; top: 10px; }
  .hp__counter {
    position: static;
    margin-top: 1.75rem;
    text-align: center;
  }
  .hp__scroll { display: none; }
}

/* Móvil */
@media (max-width: 640px) {
  .hp__inner { padding: 1.75rem 1.25rem 2rem; }
  .hp__eyebrow { font-size: 0.72rem; letter-spacing: 0.1em; }
  .hp__lead { font-size: 1.05rem; }

  .hp { --m: 200px; }
  .hp__stage { margin-top: 1.75rem; }
  .hp__card-text { white-space: normal; }
  .hp__bubble-wrap { left: -6px; top: 0; }
  .hp__bubble { font-size: 0.9rem; padding: 10px 14px; }
  .hp__bubble span { font-size: 0.8rem; }
  .hp__spark--1 { width: 24px; height: 24px; }
  .hp__pill-wrap { right: -4px; top: 6px; }
  .hp__pill { font-size: 0.78rem; padding: 7px 12px; gap: 7px; }

  .hp__card-wrap { width: 100%; }
  .hp__card { padding: 14px 18px 14px 14px; }
  .hp__card-text strong { font-size: 1.1rem; }

  .hp__cta { width: 100%; justify-content: center; height: 58px; padding: 0 20px; font-size: 1.05rem; margin-top: 1.5rem; }
  .hp__counter-num { font-size: 2.75rem; }
  .hp__tags { font-size: 0.72rem; letter-spacing: 0.08em; }
}
</style>
