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
          <div class="jm__top">
            <h2 id="jm-titulo"><span aria-hidden="true">🎮</span> ¡Juega y aprende!</h2>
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
              <span aria-hidden="true">{{ j.emoji }}</span> {{ j.nombre }}
            </button>
          </div>

          <div
            :id="'panel-' + activo"
            class="jm__panel"
            :class="'jm__panel--' + (activo === 'cepilla' ? 'verde' : 'amarillo')"
            role="tabpanel"
            :aria-labelledby="'tab-' + activo"
          >
            <p class="jm__ayuda">{{ activo === 'cepilla' ? 'Pasa el cepillo hasta dejarlo brillante.' : 'Adivina qué alimentos cuidan tus dientes.' }}</p>
            <KeepAlive>
              <CepillaDiente v-if="activo === 'cepilla'" />
              <SanoNoSano v-else />
            </KeepAlive>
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
  background: rgba(11, 46, 92, 0.55);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.jm__caja {
  width: min(560px, 100%);
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  background-color: #f0f9ff;
  background-image: radial-gradient(rgba(142, 197, 255, 0.45) 1.5px, transparent 1.5px);
  background-size: 22px 22px;
  border: 5px solid #8ec5ff;
  border-radius: 32px;
  box-shadow: 0 8px 0 #5aa8f5, 0 30px 60px rgba(0, 0, 0, 0.3);
  padding: 1.25rem 1.25rem 1.5rem;
}

.jm__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.9rem;
}

.jm__top h2 {
  margin: 0;
  font-weight: 900;
  color: #134e86;
  font-size: 1.5rem;
}

.jm__acciones { display: flex; gap: 0.5rem; }

.jm__icono {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 2px solid #fff;
  background: #fff;
  color: #134e86;
  font-size: 1.15rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 0 rgba(19, 78, 134, 0.15);
  transition: transform 0.2s, background 0.2s;
}

.jm__icono:hover { transform: translateY(-2px); background: #FFE68A; }

.jm__tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem;
  margin-bottom: 1rem;
}

.jm__tab {
  font-family: inherit;
  font-weight: 800;
  font-size: 0.95rem;
  color: #134e86;
  background: #fff;
  border: 3px solid var(--c);
  border-radius: 999px;
  padding: 0.55rem 0.75rem;
  cursor: pointer;
  transition: transform 0.2s, background 0.2s, box-shadow 0.2s;
}

.jm__tab--verde { --c: #80e89b; --cd: #4cc274; }
.jm__tab--amarillo { --c: #FFE68A; --cd: #FFD95A; }

.jm__tab:hover { transform: translateY(-2px); }

.jm__tab--on {
  background: var(--c);
  box-shadow: 0 4px 0 var(--cd);
}

.jm__panel {
  background: #fff;
  border: 5px solid var(--c);
  border-radius: 26px;
  box-shadow: 0 6px 0 var(--cd);
  padding: 1.25rem 1rem 1.5rem;
}

.jm__panel--verde { --c: #80e89b; --cd: #4cc274; }
.jm__panel--amarillo { --c: #FFE68A; --cd: #FFD95A; }

.jm__ayuda {
  margin: 0 0 0.9rem;
  text-align: center;
  color: #6B7280;
  font-size: 0.95rem;
}

/* Entrada con rebote */
.jm-enter-active, .jm-leave-active { transition: opacity 0.25s ease; }
.jm-enter-active .jm__caja { transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
.jm-leave-active .jm__caja { transition: transform 0.2s ease; }
.jm-enter-from, .jm-leave-to { opacity: 0; }
.jm-enter-from .jm__caja { transform: scale(0.85) translateY(20px); }
.jm-leave-to .jm__caja { transform: scale(0.95); }

@media (max-width: 480px) {
  .jm__top h2 { font-size: 1.2rem; }
  .jm__tab { font-size: 0.82rem; padding: 0.5rem 0.4rem; }
}

@media (prefers-reduced-motion: reduce) {
  .jm-enter-active .jm__caja, .jm-leave-active .jm__caja { transition: none; }
}
</style>
