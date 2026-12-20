import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
// Fuente Nunito guardada en el proyecto (solo caracteres latinos): carga rápido y funciona sin internet
import '@fontsource/nunito/latin-400.css'
import '@fontsource/nunito/latin-500.css'
import '@fontsource/nunito/latin-600.css'
import '@fontsource/nunito/latin-700.css'
import '@fontsource/nunito/latin-800.css'
import '@fontsource/nunito/latin-900.css'
import './assets/main.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import { vReveal } from './directives/reveal.js'

const app = createApp(App)
app.directive('reveal', vReveal)
app.use(router)
app.mount('#app')

// Modo sin conexión: el service worker guarda la web para que abra aunque no haya internet
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {})
  })
}
