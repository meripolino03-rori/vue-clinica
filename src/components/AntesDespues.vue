<template>
  <div
    ref="caja"
    class="ad"
    :class="{ 'ad--arrastrando': arrastrando }"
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
})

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
  border-radius: 6px;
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
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
  font-weight: 800;
  font-size: 0.8rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  pointer-events: none;
}

.ad__etiqueta--antes { left: 12px; background: rgba(19, 78, 134, 0.85); color: #fff; }
.ad__etiqueta--despues { right: 12px; background: rgba(128, 232, 155, 0.92); color: #134e86; }

.ad__linea {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--pos);
  width: 3px;
  margin-left: -1.5px;
  background: #fff;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.35);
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

.ad__rango:focus-visible ~ .ad__linea .ad__mango,
.ad:focus-within .ad__mango { outline: 3px solid #80e89b; outline-offset: 3px; }
</style>
