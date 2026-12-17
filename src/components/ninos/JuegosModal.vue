<template>
  <Teleport to="body">
    <Transition name="jm">
      <div v-if="abierto" class="jm" @click.self="cerrar">
        <div
          ref="caja"
          class="jm__caja"
          role="dialog"
          aria-modal="true"
          aria-labelledby="jm-titulo"
          @keydown.esc="cerrar"
          @keydown.tab="atraparFoco"
        >
          <!-- Cabecera azul con ola -->
          <header class="jm__head">
            <span class="jm__star jm__star--1" aria-hidden="true">★</span>
            <span class="jm__star jm__star--2" aria-hidden="true">★</span>
            <span class="jm__dot jm__dot--1" aria-hidden="true"></span>
            <span class="jm__dot jm__dot--2" aria-hidden="true"></span>

            <div class="jm__head-row">
              <div class="jm__brand">
                <span class="jm__brand-icon" aria-hidden="true"><i class="bi bi-controller"></i></span>
                <div>
                  <h2 id="jm-titulo">¡Juega y aprende!</h2>
                  <p>Aprende a cuidar tus dientes jugando</p>
                </div>
              </div>
              <div class="jm__acciones">
                <button
                  type="button"
                  class="jm__icono"
                  :aria-label="silencio ? 'Activar sonido' : 'Silenciar'"
                  :aria-pressed="!silencio"
                  @click="alternarSilencio"
                >
                  <i :class="silencio ? 'bi bi-volume-mute-fill' : 'bi bi-volume-up-fill'" aria-hidden="true"></i>
                </button>
                <button ref="btnCerrar" type="button" class="jm__icono" aria-label="Cerrar juegos" @click="cerrar">
                  <i class="bi bi-x-lg" aria-hidden="true"></i>
                </button>
              </div>
            </div>

            <svg class="jm__ola" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 22 C 100 0 200 40 300 20 S 500 0 600 18 V40 H0 Z" />
            </svg>
          </header>

          <div class="jm__body">
            <div class="jm__tabs" role="tablist" aria-label="Elige un juego">
              <button
                v-for="j in juegos"
                :id="'tab-' + j.id"
                :key="j.id"
                type="button"
                role="tab"
                class="jm__tab"
                :class="['jm__tab--' + j.color, { 'jm__tab--on': activo === j.id }]"
                :aria-selected="activo === j.id"
                :aria-controls="'panel-' + j.id"
                @click="elegir(j.id)"
              >
                <span class="jm__tab-icon" aria-hidden="true">{{ j.emoji }}</span> {{ j.nombre }}
              </button>
            </div>

            <div :id="'panel-' + activo" class="jm__panel" role="tabpanel" :aria-labelledby="'tab-' + activo">
              <KeepAlive>
                <CepillaDiente v-if="activo === 'cepilla'" />
                <SanoNoSano v-else />
              </KeepAlive>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, nextTick, onUnmounted } from 'vue'
import CepillaDiente from './CepillaDiente.vue'
import SanoNoSano from './SanoNoSano.vue'
import { useSonidos } from '@/composables/useSonidos.js'

const props = defineProps({ abierto: { type: Boolean, default: false } })
const emit = defineEmits(['cerrar'])

const { silencio, alternarSilencio, clic } = useSonidos()

const juegos = [
  { id: 'cepilla', nombre: 'Cepilla al diente', emoji: '🪥', color: 'verde' },
  { id: 'sano', nombre: '¿Sano o no sano?', emoji: '🍎', color: 'amarillo' },
]
const activo = ref('cepilla')
const caja = ref(null)
const btnCerrar = ref(null)
let focoPrevio = null

function elegir(id) {
  if (activo.value === id) return
  activo.value = id
  clic()
}

function cerrar() {
  emit('cerrar')
}

function atraparFoco(e) {
  const focos = caja.value?.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
  if (!focos?.length) return
  const primero = focos[0]
  const ultimo = focos[focos.length - 1]
  if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus() }
  else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus() }
}

watch(() => props.abierto, async (v) => {
  if (v) {
    focoPrevio = document.activeElement
    document.documentElement.style.overflow = 'hidden'
    await nextTick()
    btnCerrar.value?.focus()
  } else {
    document.documentElement.style.overflow = ''
    focoPrevio?.focus?.()
  }
})

onUnmounted(() => { document.documentElement.style.overflow = '' })
</script>

<style scoped>
.jm {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(11, 46, 92, 0.6);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.jm__caja {
  width: min(540px, 100%);
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  background: #fff;
  border-radius: 30px;
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.35);
  scrollbar-width: thin;
}

/* Cabecera */
.jm__head {
  position: relative;
  overflow: hidden;
  padding: 1.25rem 1.4rem 2.6rem;
  background:
    radial-gradient(circle at 85% 0%, rgba(142, 197, 255, 0.45), transparent 55%),
    linear-gradient(150deg, #134e86 0%, #1c64a8 100%);
  color: #fff;
}

.jm__head-row {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.jm__brand { display: flex; align-items: center; gap: 0.8rem; }

.jm__brand-icon {
  width: 50px;
  height: 50px;
  border-radius: 16px;
  background: #80e89b;
  color: #134e86;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.7rem;
  flex-shrink: 0;
  box-shadow: 0 4px 0 #4cc274;
  transform: rotate(-6deg);
}

.jm__head h2 {
  margin: 0;
  font-weight: 900;
  font-size: 1.45rem;
  line-height: 1.15;
  color: #fff;
}

.jm__head p {
  margin: 0.15rem 0 0;
  font-size: 0.9rem;
  color: #D6E8FF;
}

.jm__acciones { display: flex; gap: 0.45rem; }

.jm__icono {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-size: 1.05rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, transform 0.2s;
}

.jm__icono:hover { background: #fff; color: #134e86; transform: scale(1.06); }
.jm__icono:focus-visible { outline: 3px solid #FFE68A; outline-offset: 2px; }

.jm__ola {
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 100%;
  height: 26px;
  fill: #fff;
}

.jm__star {
  position: absolute;
  color: #FFE68A;
  font-size: 0.95rem;
  animation: jm-brilla 2.8s ease-in-out infinite;
}
.jm__star--1 { top: 8px; right: 112px; }
.jm__star--2 { bottom: 30px; right: 6%; font-size: 0.75rem; color: #80e89b; animation-delay: -1.2s; }

.jm__dot { position: absolute; border-radius: 50%; background: rgba(255, 255, 255, 0.5); }
.jm__dot--1 { width: 8px; height: 8px; bottom: 34px; left: 40%; }
.jm__dot--2 { width: 6px; height: 6px; top: 10px; left: 30%; background: #FFE68A; }

@keyframes jm-brilla {
  0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.8; }
  50% { transform: scale(1.35) rotate(20deg); opacity: 1; }
}

/* Cuerpo */
.jm__body { padding: 0.5rem 1.4rem 1.6rem; }

.jm__tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 5px;
  margin-bottom: 1.25rem;
  background: #eef6ff;
  border-radius: 999px;
}

.jm__tab {
  font-family: inherit;
  font-weight: 800;
  font-size: 0.92rem;
  color: #5b7499;
  background: transparent;
  border: 0;
  border-radius: 999px;
  padding: 0.6rem 0.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background 0.25s, color 0.25s, box-shadow 0.25s;
}

.jm__tab:hover { color: #134e86; }

.jm__tab--on {
  background: #fff;
  color: #134e86;
  box-shadow: 0 4px 12px rgba(19, 78, 134, 0.15), inset 0 -3px 0 var(--c);
}

.jm__tab--verde { --c: #80e89b; }
.jm__tab--amarillo { --c: #FFD95A; }

.jm__tab-icon { font-size: 1.1rem; }

.jm__panel { min-height: 380px; }

/* Entrada con rebote */
.jm-enter-active, .jm-leave-active { transition: opacity 0.25s ease; }
.jm-enter-active .jm__caja { transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
.jm-leave-active .jm__caja { transition: transform 0.2s ease; }
.jm-enter-from, .jm-leave-to { opacity: 0; }
.jm-enter-from .jm__caja { transform: scale(0.85) translateY(20px); }
.jm-leave-to .jm__caja { transform: scale(0.95); }

@media (max-width: 480px) {
  .jm__head { padding: 1rem 1rem 2.4rem; }
  .jm__head h2 { font-size: 1.15rem; }
  .jm__head p { display: none; }
  .jm__brand-icon { width: 42px; height: 42px; font-size: 1.4rem; }
  .jm__body { padding: 0.5rem 1rem 1.25rem; }
  .jm__tab { font-size: 0.8rem; }
}

@media (prefers-reduced-motion: reduce) {
  .jm-enter-active .jm__caja, .jm-leave-active .jm__caja { transition: none; }
  .jm__star { animation: none; }
}
</style>
