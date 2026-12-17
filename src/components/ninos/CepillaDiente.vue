<template>
  <div class="cd">
    <div class="cd__nivel">
      <span class="cd__nivel-txt">Nivel {{ nivel + 1 }} de {{ NIVELES.length }} · {{ NIVELES[nivel].nombre }}</span>
      <span class="cd__nivel-dots" aria-hidden="true">
        <span v-for="(n, i) in NIVELES" :key="n.nombre" :class="{ 'cd__nivel-dot--ok': i < nivel || (i === nivel && limpio), 'cd__nivel-dot--on': i === nivel }"></span>
      </span>
    </div>
    <div
      ref="zona"
      class="cd__zona"
      :class="{ 'cd__zona--limpio': limpio }"
      @pointerenter="verCepillo = true"
      @pointerleave="soltar(); verCepillo = false"
    >
      <!-- Diente limpio (debajo) -->
      <svg class="cd__diente" viewBox="0 0 200 220" aria-hidden="true">
        <defs>
          <linearGradient id="cd-brillo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffffff" />
            <stop offset="1" stop-color="#e6f2ff" />
          </linearGradient>
        </defs>
        <path :d="DIENTE" fill="url(#cd-brillo)" stroke="#8ec5ff" stroke-width="5" stroke-linejoin="round" />
        <path d="M52 48 C 46 60 44 74 46 88" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.9" />
        <!-- Cara -->
        <g class="cd__cara">
          <circle cx="76" cy="92" r="9" fill="#134e86" />
          <circle cx="124" cy="92" r="9" fill="#134e86" />
          <circle cx="79" cy="89" r="3" fill="#fff" />
          <circle cx="127" cy="89" r="3" fill="#fff" />
          <circle cx="62" cy="112" r="8" fill="#ffb3c1" opacity="0.7" />
          <circle cx="138" cy="112" r="8" fill="#ffb3c1" opacity="0.7" />
          <path v-if="limpio" d="M78 116 Q 100 142 122 116" fill="#134e86" stroke="#134e86" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
          <path v-else d="M84 124 Q 100 116 116 124" fill="none" stroke="#134e86" stroke-width="5" stroke-linecap="round" />
        </g>
      </svg>

      <!-- Suciedad (encima): se borra al cepillar -->
      <canvas
        ref="lienzo"
        class="cd__lienzo"
        role="img"
        :aria-label="limpio ? 'Diente limpio y feliz' : `Diente sucio, limpio al ${porcentaje}%`"
        @pointerdown="empezar"
        @pointermove="mover"
        @pointerup="soltar"
        @pointercancel="soltar"
      ></canvas>

      <span v-show="verCepillo && !limpio" class="cd__cepillo" :style="{ left: cx + 'px', top: cy + 'px' }" aria-hidden="true">🪥</span>

      <div v-if="limpio" class="cd__brillos" aria-hidden="true">
        <span v-for="n in 6" :key="n" :class="'cd__brillo cd__brillo--' + n">✨</span>
      </div>
    </div>

    <div class="cd__barra" aria-hidden="true">
      <span :style="{ width: porcentaje + '%' }"></span>
    </div>
    <p class="cd__estado" aria-live="polite">
      <template v-if="limpio && esUltimo">🏆 ¡Campeón del cepillado! Lo lograste en {{ segundos }} s</template>
      <template v-else-if="limpio">¡Brillante! Nivel superado en {{ segundos }} s 😁</template>
      <template v-else>Pasa el cepillo por el diente: {{ porcentaje }}% limpio</template>
    </p>
    <div v-if="limpio" class="cd__botones">
      <button v-if="!esUltimo" type="button" class="cd__btn" @click="siguienteNivel">Siguiente nivel <i class="bi bi-play-fill" aria-hidden="true"></i></button>
      <button v-else type="button" class="cd__btn" @click="desdeCero">Jugar desde el nivel 1</button>
      <button v-if="!esUltimo" type="button" class="cd__btn cd__btn--sec" @click="jugarOtraVez">Repetir</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useSonidos } from '@/composables/useSonidos.js'

const sonido = useSonidos()

const DIENTE = 'M60 20 C 30 20 15 45 15 75 C 15 110 30 135 38 170 C 44 200 50 212 64 212 C 80 212 80 160 100 160 C 120 160 120 212 136 212 C 150 212 156 200 162 170 C 170 135 185 110 185 75 C 185 45 170 20 140 20 C 120 20 112 30 100 30 C 88 30 80 20 60 20 Z'

// Cada nivel tiene más suciedad, más bichitos y un cepillo más fino
const NIVELES = [
  { nombre: 'Fácil', manchas: 14, bichitos: 3, cepillo: 36, capa: 0.75 },
  { nombre: 'Medio', manchas: 26, bichitos: 5, cepillo: 28, capa: 0.85 },
  { nombre: 'Difícil', manchas: 40, bichitos: 8, cepillo: 21, capa: 0.92 },
]
const nivel = ref(0)
const esUltimo = computed(() => nivel.value === NIVELES.length - 1)
const segundos = ref(0)
let inicioNivel = 0

const zona = ref(null)
const lienzo = ref(null)
const porcentaje = ref(0)
const limpio = ref(false)
const verCepillo = ref(false)
const cx = ref(0)
const cy = ref(0)

let ctx = null
let escala = 1
let cepillando = false
let ultimo = null
let total = 0
let medir = null

function dibujarSuciedad() {
  const c = lienzo.value
  const r = c.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  c.width = Math.round(r.width * dpr)
  c.height = Math.round(r.height * dpr)
  escala = c.width / 200
  ctx = c.getContext('2d', { willReadFrequently: true })
  ctx.setTransform(escala, 0, 0, escala, 0, 0)
  ctx.globalCompositeOperation = 'source-over'
  ctx.clearRect(0, 0, 200, 220)

  const cfg = NIVELES[nivel.value]
  // capa amarillenta
  ctx.fillStyle = `rgba(232, 200, 120, ${cfg.capa})`
  ctx.fillRect(0, 0, 200, 220)
  // manchas
  const colores = ['#c9a14a', '#b98b3c', '#d9b45a', '#a8c46a']
  for (let i = 0; i < cfg.manchas; i++) {
    ctx.fillStyle = colores[i % colores.length]
    ctx.globalAlpha = 0.55 + Math.random() * 0.35
    ctx.beginPath()
    ctx.ellipse(20 + Math.random() * 160, 25 + Math.random() * 170, 6 + Math.random() * 14, 5 + Math.random() * 11, Math.random() * 3, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  // bichitos
  for (let i = 0; i < cfg.bichitos; i++) {
    const x = 45 + Math.random() * 110
    const y = 50 + Math.random() * 120
    ctx.fillStyle = '#6fbf5a'
    ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#fff'
    ctx.beginPath(); ctx.arc(x - 3, y - 2, 2.6, 0, Math.PI * 2); ctx.arc(x + 3, y - 2, 2.6, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#134e86'
    ctx.beginPath(); ctx.arc(x - 3, y - 2, 1.2, 0, Math.PI * 2); ctx.arc(x + 3, y - 2, 1.2, 0, Math.PI * 2); ctx.fill()
  }
  // solo dentro del diente
  ctx.globalCompositeOperation = 'destination-in'
  ctx.fill(new Path2D(DIENTE))
  ctx.globalCompositeOperation = 'destination-out'

  total = contar()
  porcentaje.value = 0
  inicioNivel = 0
}

function contar() {
  const c = lienzo.value
  const d = ctx.getImageData(0, 0, c.width, c.height).data
  let n = 0
  for (let i = 3; i < d.length; i += 32) if (d[i] > 40) n++
  return n
}

function actualizarPorcentaje() {
  if (!total) return
  const p = Math.round((1 - contar() / total) * 100)
  porcentaje.value = Math.min(100, Math.max(0, p))
  if (p >= 88 && !limpio.value) {
    limpio.value = true
    segundos.value = Math.max(1, Math.round((performance.now() - inicioNivel) / 1000))
    esUltimo.value ? sonido.final(3) : sonido.brillo()
    ctx.clearRect(0, 0, 200, 220)
    porcentaje.value = 100
  }
}

function punto(e) {
  const r = lienzo.value.getBoundingClientRect()
  return { x: ((e.clientX - r.left) / r.width) * 200, y: ((e.clientY - r.top) / r.height) * 220 }
}

function borrar(a, b) {
  ctx.lineWidth = NIVELES[nivel.value].cepillo
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(a.x, a.y)
  ctx.lineTo(b.x, b.y)
  ctx.stroke()
}

function empezar(e) {
  if (limpio.value) return
  cepillando = true
  if (!inicioNivel) inicioNivel = performance.now()
  lienzo.value.setPointerCapture?.(e.pointerId)
  ultimo = punto(e)
  borrar(ultimo, ultimo)
}

function mover(e) {
  const zr = zona.value.getBoundingClientRect()
  cx.value = e.clientX - zr.left
  cy.value = e.clientY - zr.top
  if (!cepillando || limpio.value) return
  const p = punto(e)
  borrar(ultimo, p)
  if (Math.hypot(p.x - ultimo.x, p.y - ultimo.y) > 2) sonido.cepillo()
  ultimo = p
  if (!medir) medir = setTimeout(() => { medir = null; actualizarPorcentaje() }, 150)
}

function soltar() {
  if (!cepillando) return
  cepillando = false
  actualizarPorcentaje()
}

function siguienteNivel() {
  sonido.clic()
  nivel.value++
  reiniciar()
}

function desdeCero() {
  sonido.clic()
  nivel.value = 0
  reiniciar()
}

function jugarOtraVez() {
  sonido.clic()
  reiniciar()
}

function reiniciar() {
  limpio.value = false
  dibujarSuciedad()
}

// En celular la barra del navegador cambia el alto al hacer scroll:
// solo se vuelve a dibujar si cambia el ancho.
let anchoPrevio = 0
function alRedimensionar() {
  const w = lienzo.value?.getBoundingClientRect().width || 0
  if (Math.abs(w - anchoPrevio) < 2) return
  anchoPrevio = w
  reiniciar()
}

onMounted(() => {
  dibujarSuciedad()
  anchoPrevio = lienzo.value.getBoundingClientRect().width
  window.addEventListener('resize', alRedimensionar)
})
onUnmounted(() => {
  clearTimeout(medir)
  window.removeEventListener('resize', alRedimensionar)
})
</script>

<style scoped>
.cd { display: flex; flex-direction: column; align-items: center; gap: 0.8rem; }

.cd__nivel {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 800;
  color: #134e86;
  font-size: 0.95rem;
}

.cd__nivel-dots { display: flex; gap: 6px; }
.cd__nivel-dots span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #e6f2ff;
  border: 2px solid #8ec5ff;
  transition: background 0.3s, transform 0.3s;
}
.cd__nivel-dots .cd__nivel-dot--on { transform: scale(1.2); border-color: #134e86; }
.cd__nivel-dots .cd__nivel-dot--ok { background: #80e89b; border-color: #4cc274; }

.cd__botones { display: flex; gap: 0.6rem; flex-wrap: wrap; justify-content: center; }

.cd__zona {
  position: relative;
  width: min(220px, 100%);
  aspect-ratio: 200 / 220;
  cursor: none;
  touch-action: none;
  user-select: none;
}

.cd__diente, .cd__lienzo { position: absolute; inset: 0; width: 100%; height: 100%; }
.cd__diente { filter: drop-shadow(0 8px 0 rgba(19, 78, 134, 0.12)); }

.cd__zona--limpio .cd__diente { animation: cd-salto 0.6s cubic-bezier(0.34, 1.56, 0.64, 1); }

@keyframes cd-salto {
  0% { transform: scale(1); }
  40% { transform: scale(1.1) rotate(-4deg); }
  100% { transform: scale(1); }
}

.cd__cepillo {
  position: absolute;
  font-size: 2.2rem;
  transform: translate(-30%, -70%) rotate(-30deg);
  pointer-events: none;
  filter: drop-shadow(0 3px 2px rgba(0, 0, 0, 0.2));
}

.cd__brillos { position: absolute; inset: 0; pointer-events: none; }
.cd__brillo { position: absolute; font-size: 1.3rem; animation: cd-brilla 1.2s ease-in-out infinite; }
.cd__brillo--1 { top: 5%;  left: 10%; }
.cd__brillo--2 { top: 12%; right: 6%; animation-delay: -0.3s; }
.cd__brillo--3 { top: 48%; left: -4%; animation-delay: -0.6s; }
.cd__brillo--4 { top: 44%; right: -6%; animation-delay: -0.9s; }
.cd__brillo--5 { bottom: 6%; left: 22%; animation-delay: -0.4s; }
.cd__brillo--6 { bottom: 10%; right: 18%; animation-delay: -0.8s; }

@keyframes cd-brilla {
  0%, 100% { transform: scale(0.7); opacity: 0.5; }
  50% { transform: scale(1.2); opacity: 1; }
}

.cd__barra {
  width: min(240px, 100%);
  height: 12px;
  border-radius: 999px;
  background: #e6f2ff;
  border: 2px solid #8ec5ff;
  overflow: hidden;
}

.cd__barra span {
  display: block;
  height: 100%;
  background: #80e89b;
  border-radius: 999px;
  transition: width 0.2s;
}

.cd__estado { margin: 0; text-align: center; color: #134e86; font-weight: 700; font-size: var(--text-small); min-height: 1.5em; }

.cd__btn {
  background: #80e89b;
  color: #134e86;
  font-weight: 800;
  font-family: inherit;
  font-size: var(--text-small);
  border: 2px solid #fff;
  border-radius: 999px;
  padding: 0.6rem 1.4rem;
  cursor: pointer;
  box-shadow: 0 5px 0 #4cc274;
  transition: transform 0.2s;
}
.cd__btn:hover { transform: translateY(-2px); }
.cd__btn i { vertical-align: -1px; }
.cd__btn--sec { background: #fff; border-color: #8ec5ff; box-shadow: 0 5px 0 #8ec5ff; }
.cd__btn--sec:active { box-shadow: 0 2px 0 #8ec5ff; }
.cd__btn:active { transform: translateY(3px); box-shadow: 0 2px 0 #4cc274; }

@media (hover: none) { .cd__zona { cursor: auto; } .cd__cepillo { display: none; } }

@media (prefers-reduced-motion: reduce) {
  .cd__zona--limpio .cd__diente, .cd__brillo { animation: none; }
}
</style>
