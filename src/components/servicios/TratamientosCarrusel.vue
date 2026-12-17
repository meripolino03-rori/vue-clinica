<template>
  <section :id="seccionId" class="tc">
    <!-- Burbujas que suben -->
    <span v-for="n in 7" :key="'b' + n" class="tc__bubble" :class="'tc__bubble--' + n" aria-hidden="true"></span>

    <div class="container tc__container">
      <div class="tc__header">
        <div>
          <span class="tc__tag">
            <img src="@/assets/images/diente-icono.webp" alt="" aria-hidden="true" class="tc__tag-icon" loading="lazy" decoding="async" />
            Soluciones
          </span>
          <h2>{{ titulo }}</h2>
          <p>{{ subtitulo }}</p>
        </div>
        <div class="tc__arrows">
          <button type="button" class="tc__arrow" :disabled="alInicio" aria-label="Anterior" @click="mover(-1)">
            <i class="bi bi-chevron-left" aria-hidden="true"></i>
          </button>
          <button type="button" class="tc__arrow" :disabled="alFinal" aria-label="Siguiente" @click="mover(1)">
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <div
        ref="track"
        class="tc__track"
        :class="{ 'tc__track--drag': arrastrando, 'tc__track--ini': alInicio, 'tc__track--fin': alFinal }"
        @scroll.passive="actualizar"
        @pointerdown="iniciarArrastre"
      >
        <article
          v-for="(t, i) in items"
          :key="t.titulo"
          class="tc__card"
          :class="{ 'tc__card--open': abierto === i }"
          role="button"
          tabindex="0"
          :aria-expanded="abierto === i"
          @click="alternar(i)"
          @keydown.enter.prevent="alternar(i)"
          @keydown.space.prevent="alternar(i)"
        >
          <div class="tc__body">
            <div class="tc__top">
              <span class="tc__badge">{{ t.categoria || 'Tratamiento' }}</span>
              <span class="tc__num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            </div>
            <h3>{{ t.titulo }}</h3>
            <p class="tc__desc">{{ t.desc }}</p>
            <span class="tc__more">Ver tratamiento <i class="bi bi-plus-lg" aria-hidden="true"></i></span>
          </div>

          <!-- Capa que sube como agua -->
          <div class="tc__liquid" :aria-hidden="abierto !== i">
            <span class="tc__wave tc__wave--a" aria-hidden="true"></span>
            <span class="tc__wave tc__wave--b" aria-hidden="true"></span>
            <img v-if="!rotas.has(i)" :src="t.imagen" :alt="t.titulo" loading="lazy" decoding="async" @error="marcarRota(i)" />
            <div class="tc__overlay">
              <span class="tc__overlay-titulo">{{ t.titulo }}</span>
              <ul v-if="t.detalles?.length" class="tc__detalles">
                <li v-for="d in t.detalles" :key="d"><i class="bi bi-check-circle-fill" aria-hidden="true"></i>{{ d }}</li>
              </ul>
              <span class="tc__close">✕ Cerrar</span>
            </div>
          </div>
        </article>
      </div>

      <div class="tc__progress" aria-hidden="true">
        <span class="tc__progress-bar" :style="{ width: progreso + '%' }"></span>
      </div>
    </div>

    <!-- Olas al pie de la sección -->
    <svg class="tc__sea tc__sea--back" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 60 C 240 10 480 110 720 60 S 1200 10 1440 60 S 1920 110 2160 60 S 2640 10 2880 60 V120 H0 Z" />
    </svg>
    <svg class="tc__sea tc__sea--front" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 70 C 240 110 480 30 720 70 S 1200 110 1440 70 S 1920 30 2160 70 S 2640 110 2880 70 V120 H0 Z" />
    </svg>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'

defineProps({
  titulo: { type: String, required: true },
  subtitulo: { type: String, default: '' },
  items: { type: Array, required: true },
  seccionId: { type: String, default: undefined },
})

const track = ref(null)
const abierto = ref(null)
const progreso = ref(0)
const alInicio = ref(true)
const alFinal = ref(false)
const arrastrando = ref(false)
const rotas = ref(new Set())

function marcarRota(i) {
  rotas.value = new Set(rotas.value).add(i)
}

let movido = false
function alternar(i) {
  if (movido) return // fue un arrastre, no un clic
  abierto.value = abierto.value === i ? null : i
}

function actualizar() {
  const el = track.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  const x = el.scrollLeft
  alInicio.value = x <= 4
  alFinal.value = x >= max - 4
  const visible = el.clientWidth / el.scrollWidth
  progreso.value = max <= 0 ? 100 : Math.round((visible + (1 - visible) * (x / max)) * 100)
}

function mover(dir) {
  const el = track.value
  if (!el) return
  const card = el.querySelector('.tc__card')
  const paso = card ? card.offsetWidth + 24 : 300
  el.scrollBy({ left: dir * paso, behavior: 'smooth' })
}

// Arrastrar con el mouse (en táctil el navegador ya desliza solo)
let inicioX = 0
let inicioScroll = 0
function iniciarArrastre(e) {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  inicioX = e.clientX
  inicioScroll = track.value.scrollLeft
  movido = false
  window.addEventListener('pointermove', arrastrar)
  window.addEventListener('pointerup', soltar, { once: true })
}
function arrastrar(e) {
  const dx = e.clientX - inicioX
  if (!movido && Math.abs(dx) < 6) return
  movido = true
  arrastrando.value = true
  track.value.scrollLeft = inicioScroll - dx
}
function soltar() {
  window.removeEventListener('pointermove', arrastrar)
  arrastrando.value = false
  // el clic llega justo después de soltar: se ignora si hubo arrastre
  setTimeout(() => { movido = false }, 0)
}

onMounted(async () => {
  await nextTick()
  actualizar()
  window.addEventListener('resize', actualizar)
})
onUnmounted(() => {
  window.removeEventListener('resize', actualizar)
  window.removeEventListener('pointermove', arrastrar)
})
</script>

<style scoped>
.tc {
  position: relative;
  overflow: hidden;
  padding: 5rem 0 7.5rem;
  background:
    radial-gradient(ellipse 50% 60% at 10% 0%, rgba(142, 197, 255, 0.25), transparent 70%),
    linear-gradient(160deg, #0f4275 0%, #134e86 45%, #1c64a8 100%);
}

.tc__container { position: relative; z-index: 2; }

/* ── Cabecera ── */
.tc__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  margin-bottom: 2.25rem;
}

.tc__tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #fff;
  font-weight: 800;
  padding: 0.3rem 0.9rem;
  border-radius: 999px;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 0.85rem;
  font-size: var(--text-badge);
}

.tc__tag-icon { width: 18px; height: 18px; object-fit: contain; }

.tc__header h2 {
  font-weight: 900;
  color: #fff;
  letter-spacing: -0.5px;
  font-size: var(--text-section-title);
  margin-bottom: 0.3rem;
}

.tc__header p {
  color: rgba(255, 255, 255, 0.78);
  font-size: var(--text-body);
}

.tc__arrows { display: flex; gap: 0.6rem; flex-shrink: 0; }

.tc__arrow {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  color: #fff;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.25s, color 0.25s, border-color 0.25s, transform 0.25s, opacity 0.25s;
}

.tc__arrow:hover:not(:disabled) {
  background: #80e89b;
  border-color: #80e89b;
  color: #134e86;
  transform: scale(1.08);
}

.tc__arrow:disabled { opacity: 0.35; cursor: default; }

/* ── Pista ── */
.tc__track {
  display: flex;
  gap: 1.5rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding: 0.75rem 0.25rem 1.5rem;
  margin: -0.75rem -0.25rem 0;
  cursor: grab;
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 40px, #000 calc(100% - 60px), transparent 100%);
          mask-image: linear-gradient(90deg, transparent 0, #000 40px, #000 calc(100% - 60px), transparent 100%);
}

.tc__track--ini {
  -webkit-mask-image: linear-gradient(90deg, #000 0, #000 calc(100% - 60px), transparent 100%);
          mask-image: linear-gradient(90deg, #000 0, #000 calc(100% - 60px), transparent 100%);
}

.tc__track--fin {
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 40px, #000 100%);
          mask-image: linear-gradient(90deg, transparent 0, #000 40px, #000 100%);
}

.tc__track--ini.tc__track--fin { -webkit-mask-image: none; mask-image: none; }

.tc__track::-webkit-scrollbar { display: none; }

.tc__track--drag { cursor: grabbing; scroll-snap-type: none; user-select: none; }
.tc__track--drag .tc__card { pointer-events: none; }

/* ── Tarjeta ── */
.tc__card {
  flex: 0 0 300px;
  height: 340px;
  scroll-snap-align: start;
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  outline: none;
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.35s;
}

.tc__card:hover,
.tc__card:focus-visible {
  transform: translateY(-8px);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.25);
}

.tc__card:focus-visible { box-shadow: 0 0 0 3px #80e89b, 0 24px 48px rgba(0, 0, 0, 0.25); }

.tc__body {
  height: 100%;
  padding: 1.5rem 1.5rem 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.tc__top { display: flex; align-items: center; justify-content: space-between; }

.tc__badge {
  background: #d5f2dd;
  color: #1a8a4a;
  font-weight: 700;
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
  font-size: var(--text-badge);
}

.tc__num {
  font-size: 2.1rem;
  font-weight: 900;
  line-height: 1;
  color: #e6f2ff;
  transition: color 0.3s;
}

.tc__card:hover .tc__num { color: #8ec5ff; }

.tc__body h3 {
  font-weight: 900;
  color: #134e86;
  font-size: var(--text-card-title);
  line-height: 1.25;
}

.tc__desc {
  color: #5b6b7f;
  font-size: var(--text-small);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tc__more {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 800;
  color: #134e86;
  font-size: var(--text-small);
}

.tc__more i {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #80e89b;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  transition: transform 0.3s;
}

.tc__card:hover .tc__more i { transform: rotate(90deg); }

/* ── Capa de agua ── */
.tc__liquid {
  position: absolute;
  inset: 0;
  z-index: 3;
  background: #134e86;
  transform: translateY(calc(100% + 40px));
  transition: transform 0.75s cubic-bezier(0.65, 0, 0.35, 1);
}

.tc__card--open .tc__liquid { transform: translateY(0); }

.tc__liquid img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.15);
  transition: transform 1.2s ease;
}

.tc__card--open .tc__liquid img { transform: scale(1); }

/* Ola en el borde superior: queda fuera de la tarjeta cuando el agua llega arriba */
.tc__wave {
  position: absolute;
  left: 0;
  bottom: 100%;
  width: 200%;
  height: 26px;
  background-repeat: repeat-x;
  background-size: 50% 100%;
  animation: tc-ola 2.2s linear infinite;
}

.tc__wave--a {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 26' preserveAspectRatio='none'%3E%3Cpath d='M0 13 C 50 0 100 26 150 13 S 250 0 300 13 V26 H0 Z' fill='%23134e86'/%3E%3C/svg%3E");
}

.tc__wave--b {
  height: 32px;
  opacity: 0.5;
  animation-duration: 3.4s;
  animation-direction: reverse;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 32' preserveAspectRatio='none'%3E%3Cpath d='M0 16 C 50 32 100 0 150 16 S 250 32 300 16 V32 H0 Z' fill='%2380e89b'/%3E%3C/svg%3E");
}

@keyframes tc-ola {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

.tc__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(13, 53, 96, 0.95) 0%, rgba(19, 78, 134, 0.55) 55%, rgba(19, 78, 134, 0.1) 100%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1.4rem;
  gap: 0.65rem;
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 0.4s ease 0.35s, transform 0.4s ease 0.35s;
}

.tc__card--open .tc__overlay { opacity: 1; transform: translateY(0); }

.tc__overlay-titulo {
  font-weight: 900;
  color: #fff;
  font-size: var(--text-card-title);
  line-height: 1.2;
}

.tc__detalles {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.tc__detalles li {
  display: flex;
  gap: 0.45rem;
  align-items: flex-start;
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.85rem;
  line-height: 1.4;
}

.tc__detalles i { color: #80e89b; margin-top: 2px; flex-shrink: 0; }

.tc__close {
  display: inline-flex;
  width: fit-content;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  color: #fff;
  font-size: var(--text-small);
  font-weight: 700;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* ── Barra de avance ── */
.tc__progress {
  height: 4px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.15);
  margin-top: 1.25rem;
  overflow: hidden;
}

.tc__progress-bar {
  display: block;
  height: 100%;
  border-radius: 4px;
  background: #80e89b;
  transition: width 0.3s ease;
}

/* ── Mar al pie ── */
.tc__sea {
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 200%;
  height: 90px;
  z-index: 1;
  animation: tc-mar 18s linear infinite;
}

.tc__sea--back { fill: rgba(142, 197, 255, 0.18); height: 110px; animation-duration: 26s; animation-direction: reverse; }
.tc__sea--front { fill: rgba(128, 232, 155, 0.16); }

@keyframes tc-mar {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

/* ── Burbujas ── */
.tc__bubble {
  position: absolute;
  bottom: -40px;
  z-index: 1;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.35);
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.05) 60%);
  animation: tc-burbuja linear infinite;
  pointer-events: none;
}

.tc__bubble--1 { left: 6%;  width: 14px; height: 14px; animation-duration: 11s; }
.tc__bubble--2 { left: 18%; width: 22px; height: 22px; animation-duration: 15s; animation-delay: -4s; }
.tc__bubble--3 { left: 34%; width: 10px; height: 10px; animation-duration: 9s;  animation-delay: -2s; }
.tc__bubble--4 { left: 52%; width: 18px; height: 18px; animation-duration: 13s; animation-delay: -7s; }
.tc__bubble--5 { left: 68%; width: 12px; height: 12px; animation-duration: 10s; animation-delay: -5s; }
.tc__bubble--6 { left: 82%; width: 24px; height: 24px; animation-duration: 16s; animation-delay: -9s; }
.tc__bubble--7 { left: 94%; width: 9px;  height: 9px;  animation-duration: 8s;  animation-delay: -3s; }

@keyframes tc-burbuja {
  0%   { transform: translate(0, 0); opacity: 0; }
  10%  { opacity: 1; }
  50%  { transform: translate(14px, -50vh); }
  90%  { opacity: 0.8; }
  100% { transform: translate(-8px, -105vh); opacity: 0; }
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .tc { padding: 4rem 0 6rem; }
  .tc__header { flex-direction: column; align-items: flex-start; }
  .tc__arrows { display: none; }
  .tc__card { flex-basis: 82%; }
  .tc__track { cursor: auto; }
}

@media (prefers-reduced-motion: reduce) {
  .tc__sea, .tc__wave, .tc__bubble { animation: none; }
  .tc__bubble { display: none; }
  .tc__liquid, .tc__liquid img, .tc__overlay, .tc__card { transition: none; }
}
</style>
