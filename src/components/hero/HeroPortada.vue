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

    <!-- Dientecitos de fondo -->
    <div class="hp__teeth" aria-hidden="true">
      <svg v-for="d in dientesFondo" :key="d.cls" :class="['hp__tooth', d.cls]" viewBox="0 0 24 24">
        <path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.2 5 1.8 8 .5 3 .8 5.5 2.2 5.5 1.6 0 1.5-5 3.2-5h1.6c1.7 0 1.6 5 3.2 5 1.4 0 1.7-2.5 2.2-5.5.6-3 1.8-5 1.8-8C21 5 19.5 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z" />
      </svg>
    </div>

    <div class="hp__inner">
      <p class="hp__eyebrow hp-in" style="--d: 0.05s">ODONTOLOGÍA PARA NIÑOS Y ADULTOS • HUÁNUCO</p>

      <h1 id="hp-title" class="hp__title hp-in" style="--d: 0.15s">
        Tu sonrisa lo dice todo.<br />Nosotros la
        <span class="hp__mark">cuidamos<svg class="hp__mark-line" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 16C70 6 170 4 296 14" /></svg></span>.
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
          <svg class="hp__rays hp__rays--kids" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#FFD95A" stroke-width="3.2" stroke-linecap="round"><path d="M20 4v9" /><path d="M6 12l6 6" /><path d="M34 12l-6 6" /></g></svg>
          <RouterLink to="/servicios/infantil" class="hp__card hp__float">
            <span class="hp__card-icon hp__card-icon--yellow" aria-hidden="true">
              <svg width="42" height="42" viewBox="0 0 32 32" fill="none" stroke="#0B2E5C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="16" cy="17" r="10" fill="#FFE9A8" />
                <path d="M6.5 15c1-6 6-8.5 10.5-8 3.5.3 6.7 2.6 8 6.5-2.6-1.6-5.4-2-8-1.4-2.6.6-4.6.4-6-1.2-1 1.9-2.4 3.2-4.5 4.1z" fill="#6B3E1E" stroke="#0B2E5C" />
                <circle cx="12.4" cy="17.4" r="1.1" fill="#0B2E5C" stroke="none" />
                <circle cx="19.6" cy="17.4" r="1.1" fill="#0B2E5C" stroke="none" />
                <path d="M11.8 21c1.1 1.6 2.6 2.3 4.2 2.3s3.1-.7 4.2-2.3" />
              </svg>
            </span>
            <span class="hp__card-text">
              <strong>Para los peques</strong>
              <span>Odontopediatría sin miedo</span>
            </span>
            <span class="hp__card-go" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
          </RouterLink>
        </div>

        <!-- Tarjeta adultos -->
        <div class="hp__card-wrap hp__card-wrap--adults hp-depth" style="--depth: 38">
          <svg class="hp__rays hp__rays--adults" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#5EE1F5" stroke-width="3.2" stroke-linecap="round"><path d="M20 4v9" /><path d="M6 12l6 6" /><path d="M34 12l-6 6" /></g></svg>
          <RouterLink to="/servicios/adultos" class="hp__card hp__float2">
            <span class="hp__card-icon hp__card-icon--blue" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.2 5 1.8 8 .5 3 .8 5.5 2.2 5.5 1.6 0 1.5-5 3.2-5h1.6c1.7 0 1.6 5 3.2 5 1.4 0 1.7-2.5 2.2-5.5.6-3 1.8-5 1.8-8C21 5 19.5 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z" /></svg>
            </span>
            <span class="hp__card-text">
              <strong>Para adultos</strong>
              <span>Estética, ortodoncia<br />e implantes</span>
            </span>
            <span class="hp__card-go" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
          </RouterLink>
        </div>

      </div>

      <!-- Enlace al equipo -->
      <RouterLink to="/nosotros" class="hp__team hp-in" style="--d: 0.6s">
        Conoce a nuestro equipo <i class="bi bi-arrow-right" aria-hidden="true"></i>
      </RouterLink>

      <!-- Contador -->
      <div class="hp__counter hp-in" style="--d: 0.75s">
        <p class="hp__counter-num">+{{ contadorTexto }}</p>
        <p class="hp__counter-label">sonrisas cuidadas<br />en Huánuco</p>
      </div>

      <nav class="hp__tags hp-in" style="--d: 0.85s" aria-label="Especialidades">
        <template v-for="(t, i) in especialidades" :key="t.texto">
          <span v-if="i" class="hp__tags-sep" aria-hidden="true">/</span>
          <RouterLink :to="t.to">{{ t.texto }}</RouterLink>
        </template>
      </nav>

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

// Posiciones de los dientes de fondo (ver CSS .hp__tooth--N)
const dientesFondo = [1, 2, 3, 4, 5].map(n => ({ cls: `hp__tooth--${n}` }))

const especialidades = [
  { texto: 'NIÑOS', to: '/servicios/infantil' },
  { texto: 'ADULTOS', to: '/servicios/adultos' },
  { texto: 'ORTODONCIA', to: '/servicios/adultos#tratamientos' },
  { texto: 'IMPLANTES', to: '/servicios/adultos#tratamientos' },
]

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
  background: radial-gradient(120% 90% at 50% 12%, #2C6CB5 0%, #19538F 45%, #0D3563 100%);
  isolation: isolate;
}

.hp__inner {
  position: relative;
  max-width: 1440px;
  margin: 0 auto;
  padding: clamp(2.5rem, 6.5vh, 4.75rem) 6rem clamp(2.5rem, 6vh, 4.5rem);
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
  background: radial-gradient(circle, rgba(142, 197, 255, 0.2) 0%, rgba(142, 197, 255, 0) 65%);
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
  background: rgba(142, 197, 255, 0.12);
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
  background: radial-gradient(circle, rgba(190, 225, 255, 0.38) 0%, rgba(190, 225, 255, 0) 68%);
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
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 16px 16px 16px;
  border-radius: 26px;
  text-align: left;
  text-decoration: none;
  color: #0B2E5C;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.96), rgba(232, 243, 255, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow:
    0 20px 40px rgba(8, 40, 90, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 1);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transition: box-shadow 0.3s ease, background 0.3s ease;
}

.hp__card:hover {
  color: #0B2E5C;
  background: #fff;
  box-shadow: 0 26px 52px rgba(8, 40, 90, 0.36), 0 0 0 4px rgba(134, 239, 172, 0.35);
}

.hp__card-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.hp__card:hover .hp__card-icon { transform: rotate(-8deg) scale(1.06); }
.hp__card-icon--yellow { background: #FFD95A; box-shadow: 0 6px 14px rgba(255, 196, 0, 0.35); }
.hp__card-icon--blue { background: linear-gradient(145deg, #2F7FD8, #134e86); box-shadow: 0 6px 14px rgba(19, 78, 134, 0.35); }

.hp__card-text { display: flex; flex-direction: column; gap: 2px; white-space: nowrap; }
.hp__card-text strong { font-size: 1.25rem; font-weight: 900; color: #0B2E5C; }
.hp__card-text span { font-size: 0.94rem; color: #33557F; line-height: 1.3; }

/* Botón de flecha */
.hp__card-go {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin-left: 6px;
  border-radius: 50%;
  background: #134e86;
  flex-shrink: 0;
  box-shadow: 0 6px 14px rgba(19, 78, 134, 0.35);
  transition: transform 0.3s ease, background 0.3s ease;
}

.hp__card:hover .hp__card-go { background: #0B2E5C; transform: translateX(4px); }

/* Destellos junto a las tarjetas */
.hp__rays {
  position: absolute;
  width: 38px;
  height: 38px;
  top: -30px;
  animation: hp-rayos 2.8s ease-in-out infinite;
  pointer-events: none;
}

.hp__rays--kids { left: -14px; transform: rotate(-30deg); }
.hp__rays--adults { right: -14px; transform: rotate(30deg); animation-delay: 1.4s; }

@keyframes hp-rayos {
  0%, 100% { opacity: 0.55; scale: 0.9; }
  50% { opacity: 1; scale: 1.08; }
}

/* Subrayado verde en "cuidamos" */
.hp__mark {
  position: relative;
  display: inline-block;
  white-space: nowrap;
}

.hp__mark-line {
  position: absolute;
  left: -2%;
  right: -4%;
  width: 106%;
  bottom: -0.16em;
  height: 0.28em;
  overflow: visible;
  pointer-events: none;
}

.hp__mark-line path {
  fill: none;
  stroke: #4ADE80;
  stroke-width: 6;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
  filter: drop-shadow(0 0 6px rgba(74, 222, 128, 0.55));
  stroke-dasharray: 320;
  stroke-dashoffset: 320;
  animation: hp-trazo 1.1s cubic-bezier(0.65, 0, 0.35, 1) 1s forwards;
}

@keyframes hp-trazo { to { stroke-dashoffset: 0; } }

/* Dientecitos de fondo */
.hp__teeth {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
}

.hp__tooth {
  position: absolute;
  fill: rgba(142, 197, 255, 0.06);
  stroke: rgba(170, 215, 255, 0.4);
  stroke-width: 0.9;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 8px rgba(142, 197, 255, 0.45));
  translate: calc(var(--x) * var(--dz) * 1px) calc(var(--y) * var(--dz) * 1px);
  animation: hp-diente var(--dur, 9s) ease-in-out var(--delay, 0s) infinite;
}

.hp__tooth--1 { --dz: -20; --dur: 9s;  left: 15%;  top: 16%; width: 78px;  height: 78px; rotate: -12deg; }
.hp__tooth--2 { --dz: -34; --dur: 11s; right: 9%;  top: 19%; width: 112px; height: 112px; rotate: 10deg; --delay: -3s; }
.hp__tooth--3 { --dz: -14; --dur: 8s;  right: 16%; top: 37%; width: 50px;  height: 50px; rotate: -6deg; --delay: -5s; opacity: 0.8; }
.hp__tooth--4 { --dz: -26; --dur: 10s; left: 8%;   top: 58%; width: 44px;  height: 44px; rotate: 14deg; --delay: -2s; opacity: 0.7; }
.hp__tooth--5 { --dz: -18; --dur: 12s; right: 24%; top: 8%;  width: 36px;  height: 36px; rotate: -18deg; --delay: -6s; opacity: 0.6; }

@keyframes hp-diente {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
}

/* ============================================================
   CTA, CONTADOR, ETIQUETAS, SCROLL
============================================================ */
/* Enlace "Conoce a nuestro equipo" (mismo estilo que la portada anterior) */
.hp__team {
  position: relative;
  z-index: 2;
  margin-top: 2.5vh;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0.7rem 0.5rem;
  color: #fff;
  font-weight: 700;
  font-size: 1.15rem;
  text-decoration: none;
  transition: color 0.25s ease;
}

.hp__team::after {
  content: '';
  position: absolute;
  left: 0.5rem;
  right: 2.1rem;
  bottom: 0.45rem;
  height: 2px;
  background: currentColor;
  transform-origin: left;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.hp__team i { font-size: 1.2rem; transition: transform 0.25s ease; }
.hp__team:hover { color: #86EFAC; }
.hp__team:hover::after { transform: scaleX(0.4); }
.hp__team:hover i { transform: translateX(5px); }
.hp__team:focus-visible { outline: 3px solid #FFE68A; outline-offset: 4px; border-radius: 6px; }

.hp__counter {
  position: absolute;
  left: 6rem;
  bottom: clamp(2.5rem, 6vh, 4.5rem);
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
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.35rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #D6E8FF;
}

.hp__tags a {
  color: #D6E8FF;
  text-decoration: none;
  padding: 0.25rem 0.1rem;
  border-bottom: 1.5px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.hp__tags a:hover { color: #86EFAC; border-color: currentColor; }
.hp__tags-sep { opacity: 0.6; }

.hp__scroll {
  position: absolute;
  right: 6rem;
  bottom: clamp(2rem, 5vh, 4rem);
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
  .hp__spark, .hp__scroll-btn svg, .hp__rays, .hp__tooth { animation: none; }
  .hp__mark-line path { animation: none; stroke-dashoffset: 0; }
  .hp__tooth { translate: none; }
  .hp__tilt, .hp__title, .hp-depth, .hp__blob { transform: none; translate: none; }
}

/* ============================================================
   RESPONSIVE
============================================================ */
@media (max-width: 1280px) {
  .hp__inner { padding-left: 3rem; padding-right: 3rem; }
  .hp__counter { left: 3rem; }
  .hp__scroll { right: 3rem; }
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

  .hp__card-wrap { width: 100%; }
  .hp__card { padding: 12px; gap: 12px; }
  .hp__card-icon { width: 48px; height: 48px; }
  .hp__card-go { width: 36px; height: 36px; margin-left: auto; }
  .hp__rays { display: none; }
  .hp__tooth--3, .hp__tooth--4, .hp__tooth--5 { display: none; }
  .hp__tooth--1 { left: 3%; top: 44%; width: 42px; height: 42px; }
  .hp__tooth--2 { right: 3%; top: 38%; width: 52px; height: 52px; }
  .hp__card-text strong { font-size: 1.1rem; }

  .hp__team { font-size: 1.05rem; margin-top: 1.25rem; }
  .hp__counter-num { font-size: 2.75rem; }
  .hp__tags { font-size: 0.7rem; letter-spacing: 0.08em; gap: 0.25rem 0.5rem; }
}
</style>
