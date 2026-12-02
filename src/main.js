import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './styles/global.css'

// ───────── Routing Logic ─────────
// Deteksi apakah ini domain utama atau subdomain klien
function getInvitationSlug() {
  const hostname = window.location.hostname // misal: andi-sari.domainku.my.id
  const mainDomain = import.meta.env.VITE_MAIN_DOMAIN || 'localhost'

  // Cek query param ?slug= untuk dev lokal
  const params = new URLSearchParams(window.location.search)
  if (params.get('slug')) return params.get('slug')

  // Jika hostname tepat sama dengan domain utama atau www -> bukan subdomain
  if (hostname === mainDomain || hostname === `www.${mainDomain}` || hostname === 'localhost') {
    return null
  }

  // Ambil bagian sebelum domain utama (subdomain pertama)
  if (hostname.endsWith(`.${mainDomain}`)) {
    const sub = hostname.slice(0, hostname.length - mainDomain.length - 1)
    // Abaikan subdomain "admin" dan "www"
    if (sub === 'admin' || sub === 'www') return null
    return sub
  }

  return null
}

// ───────── Routes ─────────
import LandingPage from './pages/LandingPage.vue'
import InvitationPage from './pages/InvitationPage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'

const slug = getInvitationSlug()

// Jika ada slug -> semua route mengarah ke undangan
// Jika tidak -> landing page
const routes = slug
  ? [
    { path: '/:pathMatch(.*)*', component: InvitationPage, props: { slug } }
  ]
  : [
    { path: '/', component: LandingPage },
    { path: '/:pathMatch(.*)*', component: NotFoundPage }
  ]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

createApp(App).use(router).mount('#app')
