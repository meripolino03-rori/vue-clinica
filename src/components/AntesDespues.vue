<template>
  <div
    ref="caja"
    class="ad"
    :class="{ 'ad--arrastrando': arrastrando, 'ad--info': infoAbierta }"
    :style="{ '--pos': pos + '%' }"
    @pointerdown="empezar"
  >
    <img class="ad__img" :src="despues" :alt="altDespues" loading="lazy" decoding="async" draggable="false" />
    <div class="ad__antes" aria-hidden="true">
      <img class="ad__img" :src="antes" alt="" loading="lazy" decoding="async" draggable="false" />
    </div>
    <!-- Para lectores de pantalla, la foto de "antes" con su descripción -->
    <img class="ad__sr" :src="antes" :alt="altAntes" loading="lazy" decoding="async" />

    <span class="ad__etiqueta ad__etiqueta--antes" aria-hidden="true">Antes</span>
    <span class="ad__etiqueta ad__etiqueta--despues" aria-hidden="true">Después</span>

    <div class="ad__linea" aria-hidden="true">
      <span class="ad__mango"><i class="bi bi-chevron-left"></i><i class="bi bi-chevron-right"></i></span>
    </div>

    <!-- Botón de información y descripción sobre cristal -->
    <button
      v-if="titulo || descripcion"
      type="button"
      class="ad__info-btn"
      :aria-expanded="infoAbierta"
      :aria-label="infoAbierta ? 'Ocultar descripción del caso' : 'Ver descripción del caso'"
      @pointerdown.stop
      @click.stop="infoAbierta = !infoAbierta"
    >
      <i :class="infoAbierta ? 'bi bi-x-lg' : 'bi bi-hand-index-thumb-fill'" aria-hidden="true"></i>
      <span v-if="!infoAbierta" class="ad__info-txt">Ver el caso</span>
    </button>
    <Transition name="ad-info">
      <div v-if="infoAbierta" class="ad__info" @pointerdown.stop>
        <strong v-if="titulo">{{ titulo }}</strong>
        <p v-if="descripcion">{{ descripcion }}</p>
      </div>
    </Transition>

    <input
      v-model.number="pos"
      class="ad__rango"
      type="range"
      min="0"
      max="100"
      step="1"
      aria-label="Desliza para comparar antes y después"
    />
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'

defineProps({
  antes: { type: String, required: true },
  despues: { type: String, required: true },
  altAntes: { type: String, default: 'Antes del tratamiento' },
  altDespues: { type: String, default: 'Después del tratamiento' },
  titulo: { type: String, default: '' },
  descripcion: { type: String, default: '' },
})

const infoAbierta = ref(false)

const caja = ref(null)
const pos = ref(50)
const arrastrando = ref(false)

function mover(e) {
  const r = caja.value.getBoundingClientRect()
  pos.value = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))
}

function empezar(e) {
  if (e.button !== undefined && e.button !== 0) return
  arrastrando.value = true
  mover(e)
  window.addEventListener('pointermove', mover)
  window.addEventListener('pointerup', soltar, { once: true })
}

function soltar() {
  arrastrando.value = false
  window.removeEventListener('pointermove', mover)
}

onUnmounted(() => window.removeEventListener('pointermove', mover))
</script>

<style scoped>
.ad {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 30px;
  cursor: ew-resize;
  user-select: none;
  touch-action: pan-y;
  background: #134e86;
}

.ad__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  pointer-events: none;
}

.ad__antes {
  position: absolute;
  inset: 0;
  clip-path: inset(0 calc(100% - var(--pos)) 0 0);
}

.ad__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.ad__etiqueta {
  position: absolute;
  bottom: 12px;
  z-index: 2;
  font-weight: 800;
  font-size: 0.85rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #fff;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
  pointer-events: none;
}

.ad__etiqueta { transition: opacity 0.2s; }
.ad--info .ad__etiqueta { opacity: 0; }

.ad__etiqueta--antes { left: 18px; }
.ad__etiqueta--despues { right: 18px; }

.ad__linea {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--pos);
  width: 0;
  z-index: 3;
  pointer-events: none;
}

.ad__mango {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 46px;
  height: 46px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: #fff;
  color: #134e86;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 0.85rem;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s;
}

.ad:hover .ad__mango,
.ad--arrastrando .ad__mango { transform: translate(-50%, -50%) scale(1.1); background: #80e89b; }

/* Control accesible por teclado (invisible, encima de todo) */
.ad__rango {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  z-index: 4;
  pointer-events: none;
}

.ad__rango:focus-visible ~ .ad__linea .ad__mango { outline: 3px solid #80e89b; outline-offset: 3px; }

/* Información del caso */
.ad__info-btn {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 6;
  min-width: 40px;
  height: 40px;
  padding: 0 0.95rem;
  border-radius: 999px;
  border: 2px solid #fff;
  background: #80e89b;
  color: #134e86;
  font-family: inherit;
  font-weight: 800;
  font-size: 0.88rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
  transition: transform 0.2s, background 0.2s;
}

.ad__info-btn[aria-expanded="true"] { padding: 0; width: 40px; }

/* Pulso suave para invitar a tocar */
.ad__info-btn[aria-expanded="false"]::after {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: inherit;
  border: 2px solid #80e89b;
  animation: ad-pulso 2.2s ease-out infinite;
  pointer-events: none;
}

@keyframes ad-pulso {
  0%   { transform: scale(1); opacity: 0.9; }
  100% { transform: scale(1.35, 1.6); opacity: 0; }
}

.ad__info-btn i { font-size: 1rem; }
.ad__info-btn[aria-expanded="false"] i { animation: ad-tap 2.2s ease-in-out infinite; }

@keyframes ad-tap {
  0%, 60%, 100% { transform: translateY(0); }
  70%           { transform: translateY(2px) scale(0.92); }
}

.ad__info-btn:hover { transform: scale(1.05); background: #6add89; }

@media (prefers-reduced-motion: reduce) {
  .ad__info-btn::after, .ad__info-btn i { animation: none !important; }
}
.ad__info-btn:focus-visible { outline: 3px solid #80e89b; outline-offset: 2px; }

.ad__info {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  z-index: 5;
  padding: 1rem 1.15rem;
  border-radius: 20px;
  background: rgba(13, 53, 96, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #fff;
  cursor: default;
}

.ad__info strong { display: block; font-weight: 800; font-size: 1rem; margin-bottom: 0.2rem; }
.ad__info p { margin: 0; font-size: 0.9rem; line-height: 1.5; color: rgba(255, 255, 255, 0.92); }

.ad-info-enter-active, .ad-info-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.ad-info-enter-from, .ad-info-leave-to { opacity: 0; transform: translateY(10px); }
</style>
