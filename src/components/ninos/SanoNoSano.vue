<template>
  <div class="sn">
    <template v-if="!terminado">
      <p class="sn__contador">Pregunta {{ indice + 1 }} de {{ ronda.length }} · ⭐ {{ puntos }}</p>

      <div class="sn__burbuja" :class="burbujaClase">
        <span :key="actual.nombre" class="sn__emoji" aria-hidden="true">{{ actual.emoji }}</span>
        <span class="sn__nombre">{{ actual.nombre }}</span>
      </div>

      <p class="sn__pregunta">¿Es bueno para tus dientes?</p>

      <div class="sn__botones">
        <button type="button" class="sn__btn sn__btn--si" :disabled="!!respuesta" @click="responder(true)">😁 ¡Sí, sano!</button>
        <button type="button" class="sn__btn sn__btn--no" :disabled="!!respuesta" @click="responder(false)">😖 ¡Cuidado!</button>
      </div>

      <!-- Espacio fijo para la respuesta: la ventana no cambia de tamaño -->
      <div class="sn__respuesta" aria-live="polite">
        <Transition name="sn-tip">
          <div v-if="respuesta" :key="indice" class="sn__caja" :class="'sn__caja--' + respuesta">
            <p class="sn__caja-txt">
              <strong>{{ respuesta === 'bien' ? '¡Muy bien!' : '¡Ups, no era!' }}</strong> {{ actual.porque }}
            </p>
            <p v-if="actual.consejo" class="sn__caja-consejo"><span aria-hidden="true">💡</span> {{ actual.consejo }}</p>
          </div>
        </Transition>
      </div>
    </template>

    <div v-else class="sn__final" aria-live="polite">
      <div class="sn__estrellas" aria-hidden="true">
        <span v-for="n in 3" :key="n" :class="{ 'sn__estrella--on': n <= estrellas }">★</span>
      </div>
      <p class="sn__resultado">¡Acertaste {{ puntos }} de {{ ronda.length }}!</p>
      <p class="sn__consejo">{{ mensajeFinal }}</p>
      <button type="button" class="sn__btn sn__btn--si" @click="nuevaRonda">Jugar otra vez</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useSonidos } from '@/composables/useSonidos.js'

const sonido = useSonidos()

const ALIMENTOS = [
  { emoji: '🍎', nombre: 'Manzana', sano: true, porque: 'Masticarla ayuda a limpiar los dientes.' },
  { emoji: '🥕', nombre: 'Zanahoria', sano: true, porque: 'Es crujiente y fortalece las encías.' },
  { emoji: '🧀', nombre: 'Queso', sano: true, porque: 'Tiene calcio para unos dientes fuertes.' },
  { emoji: '💧', nombre: 'Agua', sano: true, porque: 'Limpia la boca y no tiene azúcar.' },
  { emoji: '🥛', nombre: 'Leche', sano: true, porque: 'El calcio ayuda a cuidar tus dientes.' },
  { emoji: '🥦', nombre: 'Brócoli', sano: true, porque: 'Las verduras cuidan tu boca.' },
  { emoji: '🍬', nombre: 'Caramelo', sano: false, porque: 'El azúcar se pega y causa caries.', consejo: 'Si comes uno, enjuágate con agua y cepíllate después.' },
  { emoji: '🍭', nombre: 'Chupetín', sano: false, porque: 'Mucho rato con azúcar en la boca.', consejo: 'Mejor cómelo rapidito y luego toma agua.' },
  { emoji: '🥤', nombre: 'Gaseosa', sano: false, porque: 'Tiene azúcar y ácido que dañan el esmalte.', consejo: 'Cámbiala por agua o usa sorbete para proteger tus dientes.' },
  { emoji: '🍫', nombre: 'Chocolate', sano: false, porque: 'Mejor poquito y luego cepillarse.', consejo: 'Cómelo después del almuerzo y luego lávate los dientes.' },
  { emoji: '🍪', nombre: 'Galleta', sano: false, porque: 'Se queda entre los dientes.', consejo: 'Usa hilo dental para sacar los restitos.' },
  { emoji: '🍩', nombre: 'Rosquilla', sano: false, porque: 'Mucho azúcar para tus dientes.', consejo: 'Prefiere una fruta, y si la comes, cepíllate después.' },
]

const POR_RONDA = 8

function barajar(lista) {
  const a = [...lista]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const ronda = ref(barajar(ALIMENTOS).slice(0, POR_RONDA))
const indice = ref(0)
const puntos = ref(0)
const respuesta = ref(null)
const terminado = ref(false)
let espera = null

const actual = computed(() => ronda.value[indice.value])
const burbujaClase = computed(() => respuesta.value ? `sn__burbuja--${respuesta.value}` : '')
const estrellas = computed(() => (puntos.value >= 8 ? 3 : puntos.value >= 6 ? 2 : puntos.value >= 3 ? 1 : 0))
const mensajeFinal = computed(() =>
  estrellas.value === 3
    ? '¡Eres un experto en sonrisas sanas! 🦷'
    : 'Recuerda: agua, frutas y verduras son las mejores amigas de tus dientes.'
)

function responder(dijoSano) {
  const acierto = dijoSano === actual.value.sano
  if (acierto) puntos.value++
  respuesta.value = acierto ? 'bien' : 'mal'
  acierto ? sonido.bien() : sonido.mal()
  espera = setTimeout(() => {
    respuesta.value = null
    if (indice.value + 1 >= ronda.value.length) {
      terminado.value = true
      sonido.final(estrellas.value)
    } else indice.value++
  }, (acierto ? 2600 : 3400) + (actual.value.consejo ? 1800 : 0))
}

function nuevaRonda() {
  sonido.clic()
  ronda.value = barajar(ALIMENTOS).slice(0, POR_RONDA)
  indice.value = 0
  puntos.value = 0
  respuesta.value = null
  terminado.value = false
}

onUnmounted(() => clearTimeout(espera))
</script>

<style scoped>
.sn { display: flex; flex-direction: column; align-items: center; gap: 0.75rem; text-align: center; }

.sn__contador { margin: 0; font-weight: 800; color: #134e86; font-size: var(--text-small); }

.sn__burbuja {
  width: 170px;
  height: 170px;
  border-radius: 50%;
  background: #fff;
  border: 5px solid #8ec5ff;
  box-shadow: 0 7px 0 #5aa8f5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.2rem;
  transition: border-color 0.25s, box-shadow 0.25s;
}

.sn__burbuja--bien { border-color: #80e89b; box-shadow: 0 7px 0 #4cc274; }
.sn__burbuja--mal  { border-color: #f5a3a3; box-shadow: 0 7px 0 #e57373; animation: sn-no 0.4s; }

@keyframes sn-no {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-8px); }
  75% { transform: translateX(8px); }
}

.sn__emoji { font-size: 4.2rem; line-height: 1; animation: sn-pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1); }

@keyframes sn-pop {
  from { transform: scale(0.3); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.sn__nombre { font-weight: 900; color: #134e86; font-size: var(--text-body); }

.sn__pregunta { margin: 0.25rem 0 0; font-weight: 800; color: #134e86; font-size: var(--text-body); }

.sn__botones { display: flex; gap: 0.75rem; flex-wrap: wrap; justify-content: center; }

.sn__btn {
  font-family: inherit;
  font-weight: 800;
  font-size: var(--text-small);
  color: #134e86;
  border: 2px solid #fff;
  border-radius: 999px;
  padding: 0.65rem 1.3rem;
  cursor: pointer;
  transition: transform 0.2s;
}

.sn__btn:hover:not(:disabled) { transform: translateY(-2px); }
.sn__btn:disabled { opacity: 0.6; cursor: default; }

.sn__btn--si { background: #80e89b; box-shadow: 0 5px 0 #4cc274; }
.sn__btn--no { background: #FFE68A; box-shadow: 0 5px 0 #FFD95A; }
.sn__btn--si:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 2px 0 #4cc274; }
.sn__btn--no:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 2px 0 #FFD95A; }


.sn__respuesta {
  width: 100%;
  max-width: 340px;
  min-height: 132px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
}

.sn__caja {
  width: 100%;
  text-align: left;
  border-radius: 18px;
  padding: 0.7rem 0.95rem;
  border: 2px solid var(--b);
  background: var(--bg);
  box-shadow: 0 4px 0 var(--b);
}

.sn__caja--bien { --bg: #e9fbef; --b: #80e89b; --t: #1a7a43; }
.sn__caja--mal  { --bg: #fdecec; --b: #f5a3a3; --t: #b42323; }

.sn__caja-txt { margin: 0; color: #134e86; font-size: 0.9rem; line-height: 1.45; }
.sn__caja-txt strong { color: var(--t); }

.sn__caja-consejo {
  margin: 0.4rem 0 0;
  padding-top: 0.4rem;
  border-top: 1px dashed var(--b);
  color: #134e86;
  font-size: 0.86rem;
  line-height: 1.4;
}

.sn-tip-enter-active { transition: opacity 0.3s ease, transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1); }
.sn-tip-leave-active { transition: opacity 0.2s ease; }
.sn-tip-enter-from { opacity: 0; transform: translateY(8px) scale(0.95); }
.sn-tip-leave-to { opacity: 0; }

.sn__final { display: flex; flex-direction: column; align-items: center; gap: 0.6rem; padding: 1rem 0; }

.sn__estrellas { font-size: 2.8rem; letter-spacing: 0.3rem; color: #e6f2ff; -webkit-text-stroke: 2px #8ec5ff; }
.sn__estrella--on { color: #FFE68A; -webkit-text-stroke-color: #FFD95A; }

.sn__resultado { margin: 0; font-weight: 900; color: #134e86; font-size: var(--text-card-title); }
.sn__consejo { margin: 0; color: #33557f; font-size: var(--text-small); max-width: 300px; line-height: 1.5; }

@media (prefers-reduced-motion: reduce) {
  .sn__emoji, .sn__burbuja--mal { animation: none; }
}
</style>
