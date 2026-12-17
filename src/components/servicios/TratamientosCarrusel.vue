<template>
  <section :id="seccionId" class="tc" :class="{ 'tc--ninos': variante === 'ninos' }">
    <!-- Ola de entrada (solo niños) -->
    <svg v-if="variante === 'ninos'" class="tc__wave-top" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0 H1440 V30 C 1280 70 1120 70 960 40 S 640 0 480 35 S 160 80 0 40 Z" />
    </svg>

    <!-- Dientes de fondo -->
    <svg v-for="n in (variante === 'ninos' ? 0 : 6)" :key="'d' + n" class="tc__tooth" :class="'tc__tooth--' + n" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.2 5 1.8 8 .5 3 .8 5.5 2.2 5.5 1.6 0 1.5-5 3.2-5h1.6c1.7 0 1.6 5 3.2 5 1.4 0 1.7-2.5 2.2-5.5.6-3 1.8-5 1.8-8C21 5 19.5 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z" />
    </svg>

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
          <button type="button" class="tc__arrow" aria-label="Anterior" @click="mover(-1)">
            <i class="bi bi-chevron-left" aria-hidden="true"></i>
          </button>
          <button type="button" class="tc__arrow" aria-label="Siguiente" @click="mover(1)">
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <div
        ref="track"
        class="tc__track"
        :class="{ 'tc__track--drag': arrastrando }"
        @scroll.passive="alDesplazar"
        @pointerdown="iniciarArrastre"
      >
        <article
          v-for="(t, i) in lista"
          :key="i"
          class="tc__card"
          :class="{ 'tc__card--open': abierto === i }"
          role="button"
          :tabindex="esCopia(i) ? -1 : 0"
          :aria-hidden="esCopia(i) || undefined"
          :aria-expanded="abierto === i"
          @click="alternar(i)"
          @keydown.enter.prevent="alternar(i)"
          @keydown.space.prevent="alternar(i)"
        >
          <div class="tc__body">
            <div class="tc__top">
              <span class="tc__badge">{{ t.categoria || 'Tratamiento' }}</span>
              <span class="tc__num" aria-hidden="true">{{ String((i % items.length) + 1).padStart(2, '0') }}</span>
            </div>
            <h3>{{ t.titulo }}</h3>
            <p class="tc__desc">{{ t.desc }}</p>
            <span class="tc__more">Ver tratamiento <i class="bi bi-plus-lg" aria-hidden="true"></i></span>
          </div>

          <!-- Capa que sube como agua -->
          <div class="tc__liquid" :aria-hidden="abierto !== i">
            <span class="tc__wave tc__wave--a" aria-hidden="true"></span>
            <span class="tc__wave tc__wave--b" aria-hidden="true"></span>
            <img v-if="!rotas.has(i % items.length)" :src="t.imagen" :alt="t.titulo" loading="lazy" decoding="async" @error="marcarRota(i % items.length)" />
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

    </div>

  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'

const props = defineProps({
  titulo: { type: String, required: true },
  subtitulo: { type: String, default: '' },
  items: { type: Array, required: true },
  seccionId: { type: String, default: undefined },
  variante: { type: String, default: 'adultos' },
})

const track = ref(null)
const abierto = ref(null)

// Carrusel infinito: tres copias de la lista; se trabaja en la del medio
// y, al acercarse a un extremo, se salta (sin animación) a la copia equivalente.
const lista = computed(() => [...props.items, ...props.items, ...props.items])
const esCopia = (i) => i < props.items.length || i >= props.items.length * 2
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

function anchoSet() {
  const el = track.value
  const cards = el?.querySelectorAll('.tc__card')
  if (!cards || cards.length <= props.items.length) return 0
  return cards[props.items.length].offsetLeft - cards[0].offsetLeft
}

function recolocar() {
  const el = track.value
  const w = anchoSet()
  if (!el || !w || arrastrando.value) return
  let x = el.scrollLeft
  if (x < w * 0.5) x += w
  else if (x > w * 1.5) x -= w
  else return
  el.style.scrollSnapType = 'none'
  el.style.scrollBehavior = 'auto'
  el.scrollLeft = x
  requestAnimationFrame(() => {
    el.style.scrollSnapType = ''
    el.style.scrollBehavior = ''
  })
}

let finScroll = null
function alDesplazar() {
  clearTimeout(finScroll)
  finScroll = setTimeout(recolocar, 140)
}

function centrar() {
  const el = track.value
  const w = anchoSet()
  if (!el || !w) return
  el.style.scrollBehavior = 'auto'
  el.scrollLeft = w
  el.style.scrollBehavior = ''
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
  alDesplazar()
  // el clic llega justo después de soltar: se ignora si hubo arrastre
  setTimeout(() => { movido = false }, 0)
}

onMounted(async () => {
  await nextTick()
  centrar()
  window.addEventListener('resize', centrar)
})
onUnmounted(() => {
  clearTimeout(finScroll)
  window.removeEventListener('resize', centrar)
  window.removeEventListener('pointermove', arrastrar)
})
</script>

<style scoped>
.tc {
  position: relative;
  overflow: hidden;
  padding: 5rem 0;
  background: #134e86;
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
  color: #80e89b;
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
  color: #8ec5ff;
  transition: color 0.3s, transform 0.3s;
}

.tc__card:hover .tc__num { color: #5aa8f5; transform: scale(1.08); }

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
  background: linear-gradient(to top, rgba(10, 42, 77, 0.97) 0%, rgba(13, 53, 96, 0.9) 45%, rgba(19, 78, 134, 0.55) 75%, rgba(19, 78, 134, 0.25) 100%);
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

.tc__overlay-titulo,
.tc__detalles li { text-shadow: 0 1px 3px rgba(0, 0, 0, 0.45); }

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
  color: #fff;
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

/* ── Dientes de fondo ── */
.tc__tooth {
  position: absolute;
  z-index: 1;
  fill: rgba(142, 197, 255, 0.06);
  stroke: rgba(170, 215, 255, 0.35);
  stroke-width: 0.9;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 8px rgba(142, 197, 255, 0.35));
  animation: tc-diente var(--dur, 9s) ease-in-out var(--delay, 0s) infinite;
  pointer-events: none;
}

.tc__tooth--1 { left: 26%;  top: 5%;  width: 64px;  height: 64px;  rotate: -12deg; --dur: 9s; }
.tc__tooth--2 { right: 30%; top: 6%;  width: 40px;  height: 40px;  rotate: 14deg;  --dur: 11s; --delay: -3s; opacity: 0.7; }
.tc__tooth--3 { right: 4%;  top: 4%;  width: 96px;  height: 96px;  rotate: 10deg;  --dur: 12s; --delay: -5s; }
.tc__tooth--4 { left: 42%;  top: 12%; width: 30px;  height: 30px;  rotate: -18deg; --dur: 8s;  --delay: -2s; opacity: 0.6; }
.tc__tooth--5 { left: 1.5%; bottom: 6%; width: 46px; height: 46px; rotate: 16deg;  --dur: 10s; --delay: -6s; opacity: 0.8; }
.tc__tooth--6 { right: 2%;  bottom: 5%; width: 58px; height: 58px; rotate: -8deg;  --dur: 13s; --delay: -4s; }

@keyframes tc-diente {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-14px); }
}

/* ── Variante niños: más color y rebote ── */
.tc--ninos { padding-top: 7rem; }

.tc__wave-top {
  position: absolute;
  top: -1px;
  left: 0;
  width: 100%;
  height: 70px;
  fill: #f0f9ff;
  z-index: 1;
}

/* Niños: la foto aparece de forma simple, sin ola */
.tc--ninos .tc__wave { display: none; }
.tc--ninos .tc__liquid {
  transform: none;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.4s linear, visibility 0s linear 0.4s;
}
.tc--ninos .tc__card--open .tc__liquid {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.4s linear;
}
.tc--ninos .tc__liquid img,
.tc--ninos .tc__card--open .tc__liquid img { transform: none; transition: none; }
.tc--ninos .tc__overlay { transition-delay: 0.15s; }

.tc--ninos .tc__tag {
  background: #FFE68A;
  border-color: #FFD95A;
  color: #134e86;
  box-shadow: 0 3px 0 #FFD95A;
}

.tc--ninos .tc__card {
  --kid: #8ec5ff;
  --kid-dark: #5aa8f5;
  border: 5px solid var(--kid);
  box-shadow: 0 7px 0 var(--kid-dark), 0 16px 30px rgba(0, 0, 0, 0.18);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s;
}

.tc--ninos .tc__card:nth-child(3n + 2) { --kid: #80e89b; --kid-dark: #4cc274; }
.tc--ninos .tc__card:nth-child(3n + 3) { --kid: #FFE68A; --kid-dark: #FFD95A; }

.tc--ninos .tc__card:hover { transform: translateY(-8px); }
.tc--ninos .tc__card--open,
.tc--ninos .tc__card--open:hover { transform: none; }
.tc--ninos .tc__card:hover { box-shadow: 0 10px 0 var(--kid-dark), 0 24px 40px rgba(0, 0, 0, 0.22); }

.tc--ninos .tc__num { color: var(--kid-dark); }
.tc--ninos .tc__card:hover .tc__num { color: var(--kid-dark); transform: scale(1.15) rotate(-6deg); }

.tc--ninos .tc__badge {
  background: var(--kid);
  color: #134e86;
}

.tc--ninos .tc__more i { background: var(--kid); }

.tc--ninos .tc__arrow:hover:not(:disabled) {
  background: #FFE68A;
  border-color: #FFE68A;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .tc { padding: 4rem 0; }
  .tc--ninos { padding-top: 5rem; }
  .tc__wave-top { height: 40px; }
  .tc__tooth--2, .tc__tooth--4, .tc__tooth--5 { display: none; }
  .tc__tooth--3 { width: 56px; height: 56px; }
  .tc__header { flex-direction: column; align-items: flex-start; }
  .tc__arrows { display: none; }
  .tc__card { flex-basis: 82%; }
  .tc__track { cursor: auto; }
}

@media (prefers-reduced-motion: reduce) {
  .tc__wave, .tc__tooth { animation: none; }
  .tc__liquid, .tc__liquid img, .tc__overlay, .tc__card { transition: none; }
}
</style>
