import { ref } from 'vue'
import { SITE } from '@/config/site.js'

const KEY = 'cookie-consent'
const consent = ref(read())        // 'all' | 'necessary' | null
const bannerVisible = ref(consent.value === null)

function read() {
  try { return localStorage.getItem(KEY) } catch { return null }
}

function save(value) {
  consent.value = value
  bannerVisible.value = false
  try { localStorage.setItem(KEY, value) } catch { /* modo privado */ }
  if (value === 'all') loadAnalytics()
}

let gaLoaded = false
export function loadAnalytics() {
  if (gaLoaded || !SITE.gaId) return
  gaLoaded = true
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function () { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', SITE.gaId, { anonymize_ip: true })
}

/** Registra un evento (ej. clic en WhatsApp) si la analítica está activa */
export function trackEvent(name, params = {}) {
  if (typeof window.gtag === 'function') window.gtag('event', name, params)
}

export function useConsent() {
  return {
    consent,
    bannerVisible,
    acceptAll: () => save('all'),
    rejectOptional: () => save('necessary'),
    reopen: () => { bannerVisible.value = true },
  }
}

// Si ya aceptó en una visita anterior, carga la analítica al iniciar
if (consent.value === 'all') loadAnalytics()
