import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { applySeo } from '../seo.js'

// Las páginas internas se cargan bajo demanda (carga inicial más rápida)
export const routes = [
  {
    path: '/', name: 'home', component: HomeView,
    meta: {
      title: 'Clínica Dental en Huánuco | San Martín de Porres',
      description: 'Clínica odontológica en Huánuco para niños y adultos: odontopediatría, ortodoncia, carillas, endodoncia, limpieza y blanqueamiento. Agenda tu cita por WhatsApp.',
    },
  },
  {
    path: '/nosotros', name: 'nosotros', component: () => import('../views/NosotrosView.vue'),
    meta: {
      title: 'Nosotros y nuestro equipo de odontólogos | San Martín de Porres',
      description: 'Conoce a los cirujanos dentistas colegiados de la Clínica Dental San Martín de Porres en Huánuco: atención cercana para niños y adultos.',
    },
  },
  {
    path: '/blog', name: 'blog', component: () => import('../views/BlogView.vue'),
    meta: {
      title: 'Blog de salud dental | San Martín de Porres',
      description: 'Consejos de salud bucal para toda la familia: prevención, ortodoncia, blanqueamiento, encías y cuidado dental infantil.',
    },
  },
  {
    path: '/blog/:slug', name: 'blog-detail', component: () => import('../views/BlogDetailView.vue'),
    meta: { title: 'Blog | San Martín de Porres' },
  },
  {
    path: '/contacto', name: 'contacto', component: () => import('../views/ContactoView.vue'),
    meta: {
      title: 'Contacto y ubicación en Huánuco | San Martín de Porres',
      description: 'Visítanos en Jr. 28 de Julio 844, Huánuco, frente a la RENIEC. Horarios, teléfono y WhatsApp para agendar tu cita dental.',
    },
  },
  {
    path: '/servicios/adultos', name: 'adultos', component: () => import('../views/servicios/AdultosView.vue'),
    meta: {
      title: 'Odontología para adultos en Huánuco | San Martín de Porres',
      description: 'Limpieza, ortodoncia, carillas, endodoncia, prótesis y blanqueamiento para adultos en Huánuco. Diagnóstico personalizado.',
    },
  },
  {
    path: '/servicios/infantil', name: 'infantil', component: () => import('../views/servicios/InfantilView.vue'),
    meta: {
      title: 'Odontopediatría: dentista para niños en Huánuco | San Martín de Porres',
      description: 'Dentista para niños en Huánuco: prevención, caries infantil, selladores y atención amigable para que tu hijo sonría sin miedo.',
    },
  },
  {
    path: '/aviso-legal', name: 'aviso-legal', component: () => import('../views/legal/LegalView.vue'),
    props: { tipo: 'aviso-legal' },
    meta: { title: 'Aviso legal | San Martín de Porres', description: 'Aviso legal de la web de la Clínica Dental San Martín de Porres.' },
  },
  {
    path: '/politica-de-privacidad', name: 'privacidad', component: () => import('../views/legal/LegalView.vue'),
    props: { tipo: 'privacidad' },
    meta: { title: 'Política de privacidad | San Martín de Porres', description: 'Cómo tratamos tus datos personales conforme a la Ley N.º 29733 de Protección de Datos Personales.' },
  },
  {
    path: '/politica-de-cookies', name: 'cookies', component: () => import('../views/legal/LegalView.vue'),
    props: { tipo: 'cookies' },
    meta: { title: 'Política de cookies | San Martín de Porres', description: 'Qué cookies usa esta web y cómo gestionarlas.' },
  },
  {
    path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue'),
    meta: { title: 'Página no encontrada | San Martín de Porres', noindex: true },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) {
      // la página se carga bajo demanda: esperar a que exista la sección
      return new Promise(resolve => {
        let intentos = 0
        const buscar = () => {
          if (document.querySelector(to.hash) || intentos++ > 20) {
            resolve({ el: to.hash, top: 80, behavior: 'smooth' })
          } else setTimeout(buscar, 50)
        }
        buscar()
      })
    }
    return { top: 0 }
  },
})

router.afterEach((to) => applySeo(to))

export default router
