import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import './assets/main.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import { vReveal } from './directives/reveal.js'

const app = createApp(App)
app.directive('reveal', vReveal)
app.use(router)
app.mount('#app')
