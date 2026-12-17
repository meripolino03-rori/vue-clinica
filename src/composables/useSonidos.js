// Sonidos cortitos para los juegos, generados con Web Audio (sin archivos).
// Volumen bajo a propósito. Se pueden silenciar; la preferencia se recuerda.
import { ref } from 'vue'

const VOLUMEN = 0.08
const CLAVE = 'juegos-silencio'

let leerSilencio = false
try { leerSilencio = localStorage.getItem(CLAVE) === '1' } catch { /* sin almacenamiento */ }

const silencio = ref(leerSilencio)
let ctx = null
let master = null

function audio() {
  if (silencio.value) return null
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) return null
      ctx = new AC()
      master = ctx.createGain()
      master.gain.value = VOLUMEN
      master.connect(ctx.destination)
    }
    if (ctx.state === 'suspended') ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function tono(freq, inicio, dur, tipo = 'sine', vol = 1, freqFin) {
  const c = audio()
  if (!c) return
  const t = c.currentTime + inicio
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = tipo
  o.frequency.setValueAtTime(freq, t)
  if (freqFin) o.frequency.exponentialRampToValueAtTime(freqFin, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(master)
  o.start(t)
  o.stop(t + dur + 0.02)
}

let ultimoCepillo = 0
let ruido = null

export function useSonidos() {
  function cepillo() {
    const c = audio()
    if (!c) return
    const ahora = performance.now()
    if (ahora - ultimoCepillo < 110) return
    ultimoCepillo = ahora
    if (!ruido) {
      ruido = c.createBuffer(1, c.sampleRate * 0.15, c.sampleRate)
      const d = ruido.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    }
    const src = c.createBufferSource()
    src.buffer = ruido
    const filtro = c.createBiquadFilter()
    filtro.type = 'bandpass'
    filtro.frequency.value = 2400 + Math.random() * 900
    filtro.Q.value = 1.2
    const g = c.createGain()
    const t = c.currentTime
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12)
    src.connect(filtro).connect(g).connect(master)
    src.start(t)
    src.stop(t + 0.14)
  }

  // Diente limpio: arpegio brillante
  function brillo() {
    ;[1047, 1319, 1568, 2093].forEach((f, i) => tono(f, i * 0.09, 0.35, 'sine', 0.6))
  }

  function bien() {
    tono(784, 0, 0.14, 'triangle', 0.7)
    tono(1175, 0.11, 0.22, 'triangle', 0.7)
  }

  function mal() {
    tono(330, 0, 0.28, 'sine', 0.6, 196)
  }

  function clic() {
    tono(1200, 0, 0.05, 'sine', 0.35)
  }

  function final(estrellas = 1) {
    const notas = estrellas >= 2 ? [523, 659, 784, 1047] : [523, 659, 784]
    notas.forEach((f, i) => tono(f, i * 0.12, 0.3, 'triangle', 0.6))
  }

  function alternarSilencio() {
    silencio.value = !silencio.value
    try { localStorage.setItem(CLAVE, silencio.value ? '1' : '0') } catch { /* nada */ }
    if (!silencio.value) clic()
  }

  return { silencio, alternarSilencio, cepillo, brillo, bien, mal, clic, final }
}
