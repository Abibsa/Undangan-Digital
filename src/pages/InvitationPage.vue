<template>
  <div class="invitation" :style="themeVars" :data-type="invitation?.type">

    <!-- ─── LOADING ─── -->
    <div v-if="loading" class="inv-loading">
      <div class="inv-loading__spinner"></div>
      <p>Memuat undangan...</p>
    </div>

    <!-- ─── NOT FOUND ─── -->
    <div v-else-if="!invitation" class="inv-notfound">
      <div class="inv-notfound__inner card">
        <span class="inv-notfound__icon">🔍</span>
        <h2>Undangan Tidak Ditemukan</h2>
        <p>Tautan undangan <strong>{{ slug }}</strong> tidak valid, belum aktif, atau sudah kedaluwarsa.</p>
        <p class="text-muted" style="font-size:0.9rem;margin-top:0.5rem">
          Pastikan tautan yang Anda gunakan sudah benar.
        </p>
        <a :href="landingUrl" class="btn btn-primary" style="margin-top:1.5rem">← Kembali ke Beranda</a>
      </div>
    </div>

    <!-- ─── COVER (sebelum undangan dibuka) ─── -->
    <Transition name="cover">
      <section v-if="!opened && invitation" class="cover" @click="openInvitation">
        <div class="cover__bg" :style="coverBgStyle"></div>
        <div class="cover__overlay"></div>

        <div class="cover__card">
          <p class="cover__greeting">{{ theme.greeting }}</p>

          <!-- Foto Portrait di Cover -->
          <div v-if="photoUrl" class="cover__avatar-wrap">
            <img :src="photoUrl" :alt="invitation.title" class="cover__avatar" />
          </div>

          <p class="cover__label">{{ theme.label }}</p>

          <h1 class="cover__names">
            {{ invitation.nama_utama_1 }}
            <span v-if="invitation.nama_utama_2" class="cover__amp">
              {{ invitation.type === 'nikah' ? '&' : '·' }}
            </span>
            <span v-if="invitation.nama_utama_2">{{ invitation.nama_utama_2 }}</span>
          </h1>

          <p class="cover__date">{{ formatDate(invitation.tanggal_acara) }}</p>

          <div class="cover__guest">
            <span class="cover__guest-label">Kepada Yth. Bapak/Ibu/Saudara/i</span>
            <strong>{{ guestName }}</strong>
          </div>

          <button class="cover__open-btn btn" type="button" @click.stop="openInvitation">
            <span>{{ theme.openCta }}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
          <p class="cover__hint">Ketuk untuk membuka undangan</p>
        </div>

        <!-- Musik toggle di cover -->
        <button
          v-if="invitation.musik"
          type="button"
          class="music-btn"
          @click.stop="toggleMusic"
          :title="musicPlaying ? 'Pause Musik' : 'Play Musik'"
        >
          <span>{{ musicPlaying ? '🔊' : '🔇' }}</span>
        </button>
      </section>
    </Transition>

    <!-- ─── KONTEN UNDANGAN ─── -->
    <main v-if="opened && invitation" class="inv-main">

      <!-- Musik float button -->
      <button
        v-if="invitation.musik"
        type="button"
        class="music-btn music-btn--float"
        @click="toggleMusic"
        :title="musicPlaying ? 'Pause Musik' : 'Play Musik'"
      >
        <span>{{ musicPlaying ? '🎵' : '🔇' }}</span>
      </button>

      <!-- ─── 1. Header Pasangan / Tokoh ─── -->
      <section class="inv-header">
        <div class="inv-header__bg" :style="coverBgStyle"></div>
        <div class="inv-header__overlay"></div>
        <div class="inv-header__content">
          <span class="inv-header__badge">{{ theme.coverBadge }} {{ theme.badge }}</span>
          <p class="inv-header__label">{{ theme.label }}</p>
          <h1 class="inv-header__names">
            {{ invitation.nama_utama_1 }}
            <span v-if="invitation.nama_utama_2" class="inv-header__amp">
              {{ invitation.type === 'nikah' ? '&' : '·' }}
            </span>
            <span v-if="invitation.nama_utama_2">{{ invitation.nama_utama_2 }}</span>
          </h1>
          <p class="inv-header__date">{{ formatDate(invitation.tanggal_acara) }}</p>

          <div class="inv-header__guest fade-up">
            <span>Kepada Yth.</span>
            <strong class="inv-header__guest-name">{{ guestName }}</strong>
          </div>
        </div>
      </section>

      <!-- ─── 2. Foto & Profil Orang yang Berbahagia ─── -->
      <section class="section inv-person">
        <div class="container text-center">
          <p class="section-label">{{ theme.personSectionTitle }}</p>
          <p class="inv-person__subtitle">{{ theme.personSubtitle }}</p>

          <div v-if="photoUrl" class="person-frame fade-up">
            <div class="person-frame__arch">
              <img :src="photoUrl" :alt="invitation.title" />
            </div>
          </div>

          <h2 class="inv-person__names">
            {{ invitation.nama_utama_1 }}
            <span v-if="invitation.nama_utama_2" class="inv-person__amp">
              {{ invitation.type === 'nikah' ? '&' : '·' }}
            </span>
            <span v-if="invitation.nama_utama_2">{{ invitation.nama_utama_2 }}</span>
          </h2>
          <p class="inv-person__place">{{ invitation.lokasi_nama }}</p>
        </div>
      </section>

      <!-- ─── 3. Sambutan & Ruang Doa ─── -->
      <section class="section inv-sambutan" v-if="invitation.sambutan || theme.prayerText">
        <div class="container text-center">
          <div class="inv-ornament" aria-hidden="true">✦</div>
          <blockquote v-if="invitation.sambutan" class="inv-sambutan__text">
            {{ invitation.sambutan }}
          </blockquote>

          <div v-if="theme.prayerText" class="prayer-box card">
            <p class="section-label">{{ theme.prayerTitle }}</p>
            <p class="prayer-box__text">{{ theme.prayerText }}</p>
          </div>
        </div>
      </section>

      <!-- ─── 4. Countdown ─── -->
      <section class="section inv-countdown" v-if="!countdown.passed.value">
        <div class="container text-center">
          <p class="section-label">{{ theme.countdownTitle }}</p>
          <div class="countdown__grid">
            <div class="countdown__box">
              <span class="countdown__num">{{ pad(countdown.days.value) }}</span>
              <span class="countdown__unit">Hari</span>
            </div>
            <div class="countdown__box">
              <span class="countdown__num">{{ pad(countdown.hours.value) }}</span>
              <span class="countdown__unit">Jam</span>
            </div>
            <div class="countdown__box">
              <span class="countdown__num">{{ pad(countdown.minutes.value) }}</span>
              <span class="countdown__unit">Menit</span>
            </div>
            <div class="countdown__box">
              <span class="countdown__num">{{ pad(countdown.seconds.value) }}</span>
              <span class="countdown__unit">Detik</span>
            </div>
          </div>
        </div>
      </section>
      <section class="section inv-countdown" v-else>
        <div class="container text-center">
          <div class="countdown__passed card">
            <span>🎉</span>
            <p>Acara sudah berlangsung. Terima kasih telah hadir!</p>
          </div>
        </div>
      </section>

      <!-- ─── 5. Detail & Lokasi ─── -->
      <section class="section inv-detail">
        <div class="container">
          <div class="inv-detail__inner">
            <div class="inv-detail__card card">
              <span class="inv-detail__icon">📅</span>
              <h3>Tanggal &amp; Waktu</h3>
              <p class="inv-detail__strong">{{ formatDate(invitation.tanggal_acara) }}</p>
              <p class="text-muted">{{ formatTime(invitation.tanggal_acara) }}</p>
            </div>
            <div class="inv-detail__card card">
              <span class="inv-detail__icon">📍</span>
              <h3>Lokasi Acara</h3>
              <p class="inv-detail__strong">{{ invitation.lokasi_nama }}</p>
              <p class="text-muted">{{ invitation.lokasi_alamat }}</p>
              <a
                v-if="invitation.maps_url"
                :href="invitation.maps_url"
                class="btn btn-theme-outline btn-sm"
                target="_blank"
                rel="noopener"
                style="margin-top:0.75rem"
              >
                🗺️ Buka Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- ─── 6. Rangkaian Acara ─── -->
      <section class="section inv-events" v-if="events.length">
        <div class="container">
          <div class="text-center" style="margin-bottom:var(--space-2xl)">
            <p class="section-label">Jadwal</p>
            <h2>Rangkaian Acara</h2>
          </div>
          <div class="events__timeline">
            <div v-for="ev in events" :key="ev.id" class="event-item">
              <div class="event-item__dot"></div>
              <div class="event-item__content card">
                <span class="event-item__time">{{ formatTime(ev.waktu) }}</span>
                <h3>{{ ev.judul }}</h3>
                <p v-if="ev.keterangan" class="text-muted">{{ ev.keterangan }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ─── 7. Konfirmasi Kehadiran via WA (P1) ─── -->
      <section class="section inv-rsvp-wa" v-if="invitation.wa_number">
        <div class="container text-center">
          <div class="inv-ornament" aria-hidden="true">✦</div>
          <h2>Konfirmasi Kehadiran</h2>
          <p class="text-muted" style="max-width:440px;margin-inline:auto">
            Mohon konfirmasi kehadiran Anda melalui WhatsApp agar kami dapat mempersiapkan acara dengan baik.
          </p>
          <div class="rsvp-wa__buttons">
            <a :href="waHadir" class="btn btn-whatsapp btn-lg" target="_blank" rel="noopener">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.918-1.422A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
              ✅ Saya Hadir
            </a>
            <a :href="waTidakHadir" class="btn btn-theme-outline btn-lg" target="_blank" rel="noopener">
              😔 Tidak Bisa Hadir
            </a>
          </div>
        </div>
      </section>

      <!-- ─── 8. Form RSVP (P2) ─── -->
      <section class="section inv-rsvp-form" v-if="showRsvpForm">
        <div class="container">
          <div class="text-center" style="margin-bottom:var(--space-xl)">
            <p class="section-label">Buku Tamu</p>
            <h2>Kirim Ucapan &amp; RSVP</h2>
            <p class="text-muted">Isi form di bawah untuk konfirmasi sekaligus menuliskan doa</p>
          </div>
          <form class="rsvp-form card" @submit.prevent="submitRsvp">
            <div class="form-group">
              <label for="rsvp-name">Nama Anda *</label>
              <input id="rsvp-name" v-model="rsvpForm.nama_tamu" type="text" placeholder="Nama lengkap Anda" required />
            </div>
            <div class="form-group">
              <label>Kehadiran *</label>
              <div class="radio-group">
                <label class="radio-label">
                  <input v-model="rsvpForm.status" type="radio" value="hadir" />
                  <span>✅ Hadir</span>
                </label>
                <label class="radio-label">
                  <input v-model="rsvpForm.status" type="radio" value="tidak_hadir" />
                  <span>😔 Tidak Hadir</span>
                </label>
              </div>
            </div>
            <div class="form-group" v-if="rsvpForm.status === 'hadir'">
              <label for="rsvp-count">Jumlah Tamu (termasuk Anda)</label>
              <input id="rsvp-count" v-model.number="rsvpForm.jumlah_tamu" type="number" min="1" max="10" />
            </div>
            <div class="form-group">
              <label for="rsvp-wish">Ucapan &amp; Doa</label>
              <textarea id="rsvp-wish" v-model="rsvpForm.ucapan" rows="3" placeholder="Tuliskan ucapan atau doa terbaik Anda..."></textarea>
            </div>
            <button class="btn btn-theme-primary btn-lg" type="submit" :disabled="rsvpSubmitting">
              {{ rsvpSubmitting ? 'Mengirim...' : 'Kirim Konfirmasi & Ucapan' }}
            </button>
            <p v-if="rsvpSuccess" class="rsvp-success">✅ Terima kasih! Konfirmasi &amp; ucapan Anda sudah tersimpan.</p>
            <p v-if="rsvpError" class="rsvp-error">❌ {{ rsvpError }}</p>
          </form>
        </div>
      </section>

      <!-- ─── 9. Buku Tamu (P2) ─── -->
      <section class="section inv-guestbook" v-if="rsvps.length">
        <div class="container">
          <div class="text-center" style="margin-bottom:var(--space-xl)">
            <p class="section-label">Doa &amp; Harapan</p>
            <h2>Ucapan Tamu Undangan ({{ rsvps.length }})</h2>
          </div>
          <div class="guestbook__list">
            <div v-for="rsvp in rsvps" :key="rsvp.id" class="guestbook__item card">
              <div class="guestbook__avatar">{{ rsvp.nama_tamu.charAt(0).toUpperCase() }}</div>
              <div class="guestbook__content">
                <div class="guestbook__header">
                  <p class="guestbook__name">{{ rsvp.nama_tamu }}</p>
                  <span class="guestbook__status" :class="`status--${rsvp.status}`">
                    {{ rsvp.status === 'hadir' ? '✅ Hadir' : '😔 Tidak Hadir' }}
                  </span>
                </div>
                <p v-if="rsvp.ucapan" class="guestbook__message">{{ rsvp.ucapan }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ─── 10. Tambah ke Kalender + Footer Undangan (P2) ─── -->
      <section class="section inv-footer">
        <div class="container text-center">
          <div class="inv-ornament inv-ornament--large" aria-hidden="true">✦</div>
          <h2>
            {{ invitation.nama_utama_1 }}
            <span v-if="invitation.nama_utama_2"> &amp; {{ invitation.nama_utama_2 }}</span>
          </h2>
          <p class="text-muted">{{ formatDate(invitation.tanggal_acara) }}</p>

          <div class="inv-footer__actions">
            <a
              :href="calendarLink(invitation.title, invitation.tanggal_acara, invitation.lokasi_alamat)"
              class="btn btn-theme-outline"
              target="_blank"
              rel="noopener"
            >
              📅 Tambah ke Kalender
            </a>
            <a
              v-if="invitation.maps_url"
              :href="invitation.maps_url"
              class="btn btn-theme-outline"
              target="_blank"
              rel="noopener"
            >
              🗺️ Google Maps
            </a>
          </div>

          <p class="inv-footer__credit">
            Dibuat dengan ❤️ oleh <a :href="landingUrl">UndanganDigital</a>
          </p>
        </div>
      </section>

    </main>

    <!-- Audio element tersembunyi -->
    <audio ref="audioEl" loop :src="musikUrl" preload="none"></audio>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePocketBase } from '@/composables/usePocketBase.js'
import { useCountdown } from '@/composables/useCountdown.js'
import { getTheme } from '@/utils/theme.js'
import { formatDate, formatTime, waLink, calendarLink, pad } from '@/utils/format.js'

const props = defineProps({
  slug: { type: String, required: true }
})

const { getInvitation, getEvents, getRsvps, submitRsvp: pbSubmitRsvp, fileUrl } = usePocketBase()

// ─── State ───
const loading      = ref(true)
const invitation   = ref(null)
const events       = ref([])
const rsvps        = ref([])
const opened       = ref(false)
const audioEl      = ref(null)
const musicPlaying = ref(false)
const imgFallbackOk = ref(true)

// ─── RSVP Form (P2) ───
const showRsvpForm   = ref(true)
const rsvpForm       = ref({ nama_tamu: '', status: 'hadir', jumlah_tamu: 1, ucapan: '', invitation: '' })
const rsvpSubmitting = ref(false)
const rsvpSuccess    = ref(false)
const rsvpError      = ref('')

// ─── Computed ───
const guestName = computed(() => {
  const params = new URLSearchParams(window.location.search)
  return params.get('to')?.replace(/\+/g, ' ') || 'Tamu Undangan'
})

const theme = computed(() => getTheme(invitation.value?.type))

const themeVars = computed(() => {
  if (!invitation.value) return {}
  const t = theme.value
  const vars = {}
  for (const [k, v] of Object.entries(t)) {
    if (k.startsWith('--')) vars[k] = v
  }
  return vars
})

// Foto bawaan untuk 3 contoh undangan bila field cover di PocketBase belum diisi
const BUILTIN_PHOTOS = {
  'andi-sari':    '/images/andi-sari.jpg',
  'rina-budi':    '/images/rina-budi.jpg',
  'aqiqah-zahra': '/images/aqiqah-zahra.jpg'
}

const photoUrl = computed(() => {
  if (!invitation.value) return null
  if (invitation.value.cover) {
    return fileUrl('invitations', invitation.value.id, invitation.value.cover)
  }
  if (imgFallbackOk.value && BUILTIN_PHOTOS[invitation.value.slug]) {
    return BUILTIN_PHOTOS[invitation.value.slug]
  }
  return null
})

const coverBgStyle = computed(() => {
  if (photoUrl.value) {
    return { backgroundImage: `url(${photoUrl.value})`, backgroundSize: 'cover', backgroundPosition: 'center 25%' }
  }
  const gradients = {
    nikah:       'linear-gradient(160deg, #2D4A32 0%, #4A6B50 40%, #6B8F71 80%, #A8C5AD 100%)',
    ulang_tahun: 'linear-gradient(160deg, #A02060 0%, #C0366A 40%, #E85D8A 80%, #F4A8C2 100%)',
    aqiqah:      'linear-gradient(160deg, #5A3A1A 0%, #8A5520 40%, #B07440 80%, #D4A87A 100%)'
  }
  return { background: gradients[invitation.value?.type] || gradients.nikah }
})

const musikUrl = computed(() => {
  if (!invitation.value?.musik) return null
  return fileUrl('invitations', invitation.value.id, invitation.value.musik)
})

const waHadir = computed(() => {
  if (!invitation.value?.wa_number) return '#'
  const names = [invitation.value.nama_utama_1, invitation.value.nama_utama_2].filter(Boolean).join(' & ')
  const msg = `Assalamualaikum, saya ${guestName.value}. Dengan senang hati saya mengkonfirmasi bahwa saya akan HADIR di acara ${theme.value.badge} ${names} pada ${formatDate(invitation.value.tanggal_acara)}. 🙏`
  return waLink(invitation.value.wa_number, msg)
})

const waTidakHadir = computed(() => {
  if (!invitation.value?.wa_number) return '#'
  const names = [invitation.value.nama_utama_1, invitation.value.nama_utama_2].filter(Boolean).join(' & ')
  const msg = `Assalamualaikum, saya ${guestName.value}. Mohon maaf saya TIDAK BISA HADIR di acara ${theme.value.badge} ${names}. Semoga acaranya berjalan lancar. 🙏`
  return waLink(invitation.value.wa_number, msg)
})

const landingUrl = computed(() => {
  const mainDomain = import.meta.env.VITE_MAIN_DOMAIN || 'domainku.my.id'
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') return '/'
  return `https://${mainDomain}`
})

const countdownDate = computed(() => invitation.value?.tanggal_acara || new Date().toISOString())
const countdown = useCountdown(countdownDate)

// ─── Lifecycle ───
onMounted(async () => {
  try {
    invitation.value = await getInvitation(props.slug)
    if (invitation.value) {
      rsvpForm.value.invitation = invitation.value.id
      if (guestName.value !== 'Tamu Undangan') {
        rsvpForm.value.nama_tamu = guestName.value
      }
      events.value = await getEvents(invitation.value.id)
      rsvps.value  = await getRsvps(invitation.value.id)
    }
  } catch (e) {
    console.error('Error loading invitation:', e)
  } finally {
    loading.value = false
  }
})

// ─── Methods ───
function openInvitation() {
  opened.value = true
  if (invitation.value?.musik && audioEl.value) {
    audioEl.value.play().then(() => { musicPlaying.value = true }).catch(() => {})
  }
}

function toggleMusic() {
  if (!audioEl.value) return
  if (musicPlaying.value) {
    audioEl.value.pause()
    musicPlaying.value = false
  } else {
    audioEl.value.play().then(() => { musicPlaying.value = true }).catch(() => {})
  }
}

async function submitRsvp() {
  if (!rsvpForm.value.nama_tamu.trim()) return
  rsvpSubmitting.value = true
  rsvpSuccess.value = false
  rsvpError.value = ''
  try {
    await pbSubmitRsvp(rsvpForm.value)
    rsvpSuccess.value = true
    rsvps.value = await getRsvps(invitation.value.id)
    rsvpForm.value = {
      nama_tamu: guestName.value !== 'Tamu Undangan' ? guestName.value : '',
      status: 'hadir',
      jumlah_tamu: 1,
      ucapan: '',
      invitation: invitation.value.id
    }
  } catch (e) {
    rsvpError.value = e.message
  } finally {
    rsvpSubmitting.value = false
  }
}
</script>

<style scoped>
/* ── Wrapper ── */
.invitation {
  --theme-primary:    #6B8F71;
  --theme-primary-dk: #4A6B50;
  --theme-primary-lt: #A8C5AD;
  --theme-bg:         #F5F0E8;
  --theme-bg-alt:     #EDE5D0;
  --theme-accent:     #C9A84C;
  --theme-accent-lt:  #E8C97A;
  --theme-text:       #3A3530;
  --theme-muted:      #7A706A;
  --font-heading:     'Cormorant Garamond', Georgia, serif;
  --font-body:        'Inter', system-ui, sans-serif;
  min-height: 100vh;
  background: var(--theme-bg);
  color: var(--theme-text);
  font-family: var(--font-body);
}

.invitation h1,
.invitation h2,
.invitation h3 {
  font-family: var(--font-heading);
}

/* ── Theme-aware Buttons ── */
.btn-theme-primary {
  background: var(--theme-primary);
  color: white;
}
.btn-theme-primary:hover {
  background: var(--theme-primary-dk);
  box-shadow: 0 6px 18px rgba(0,0,0,0.16);
}
.btn-theme-outline {
  background: transparent;
  border: 2px solid var(--theme-primary);
  color: var(--theme-primary);
}
.btn-theme-outline:hover {
  background: var(--theme-primary);
  color: white;
}

/* ── Loading ── */
.inv-loading {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: var(--theme-primary);
}
.inv-loading__spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--theme-primary-lt);
  border-top-color: var(--theme-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Not Found ── */
.inv-notfound {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-xl);
  background: var(--color-cream);
}
.inv-notfound__inner {
  text-align: center;
  max-width: 420px;
  padding: var(--space-2xl);
}
.inv-notfound__icon { font-size: 3.5rem; display: block; margin-bottom: 1rem; }
.inv-notfound__inner h2 { font-family: var(--font-serif); margin-bottom: 0.5rem; }

/* ── COVER ── */
.cover {
  position: fixed;
  inset: 0;
  z-index: 50;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-md);
  overflow-y: auto;
  cursor: pointer;
}
.cover__bg {
  position: fixed;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: blur(4px);
  transform: scale(1.08);
  transition: transform 10s ease;
}
.cover:hover .cover__bg { transform: scale(1.12); }
.cover__overlay {
  position: fixed;
  inset: 0;
  background: linear-gradient(180deg, rgba(16,22,17,0.52) 0%, rgba(16,22,17,0.72) 100%);
}
.cover__card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 430px;
  text-align: center;
  color: white;
  padding: clamp(1.5rem, 4vw, 2.5rem) clamp(1.25rem, 4vw, 2rem);
  border-radius: var(--radius-xl);
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.22);
  box-shadow: 0 24px 60px rgba(0,0,0,0.35);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.7rem;
}
.cover__greeting {
  font-size: 0.84rem;
  letter-spacing: 0.04em;
  opacity: 0.9;
  font-style: italic;
  max-width: 320px;
}
.cover__avatar-wrap {
  width: clamp(112px, 28vw, 140px);
  height: clamp(112px, 28vw, 140px);
  border-radius: 50%;
  padding: 4px;
  border: 2px solid var(--theme-accent-lt, #E8C97A);
  background: rgba(255,255,255,0.12);
  box-shadow: 0 10px 28px rgba(0,0,0,0.35);
}
.cover__avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  border-radius: 50%;
}
.cover__label {
  font-size: 0.76rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--theme-accent-lt, #E8C97A);
  font-weight: 600;
}
.cover__names {
  font-size: clamp(1.85rem, 6vw, 3.1rem);
  font-weight: 600;
  line-height: 1.2;
  text-shadow: 0 2px 18px rgba(0,0,0,0.35);
  overflow-wrap: break-word;
  max-width: 100%;
}
.cover__amp {
  font-style: italic;
  color: var(--theme-accent-lt, #E8C97A);
  margin-inline: 0.25em;
}
.cover__date {
  font-size: 0.92rem;
  opacity: 0.86;
}
.cover__guest {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  border: 1px solid rgba(255,255,255,0.28);
  background: rgba(255,255,255,0.12);
  padding: 0.55rem 1.35rem;
  border-radius: var(--radius-lg);
  font-size: 0.88rem;
  width: 100%;
  max-width: 300px;
}
.cover__guest-label {
  font-size: 0.75rem;
  opacity: 0.8;
}
.cover__open-btn {
  background: rgba(255,255,255,0.18);
  border: 1.5px solid rgba(255,255,255,0.7);
  color: white;
  backdrop-filter: blur(4px);
  padding: 0.8rem 1.75rem;
  font-size: 0.95rem;
  margin-top: 0.35rem;
  animation: pulse 2.2s ease-in-out infinite;
}
.cover__open-btn:hover {
  background: rgba(255,255,255,0.3);
  border-color: white;
}
.cover__hint { font-size: 0.74rem; opacity: 0.65; }
@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0.3); }
  50%       { box-shadow: 0 0 0 10px rgba(255,255,255,0); }
}

/* Musik button */
.music-btn {
  position: fixed;
  bottom: var(--space-lg);
  right: var(--space-lg);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(255,255,255,0.22);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255,255,255,0.45);
  color: white;
  font-size: 1.15rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 60;
  transition: transform var(--transition), background var(--transition);
}
.music-btn:hover { transform: scale(1.06); }
.music-btn--float {
  background: var(--theme-primary);
  border: none;
  box-shadow: 0 6px 20px rgba(0,0,0,0.22);
}

/* ── Cover transition ── */
.cover-leave-active {
  transition: opacity 0.55s ease, transform 0.55s ease;
}
.cover-leave-to {
  opacity: 0;
  transform: scale(0.98);
}

/* ── Main content ── */
.inv-main { background: var(--theme-bg); }

/* ── Header undangan ── */
.inv-header {
  position: relative;
  min-height: clamp(460px, 72vh, 620px);
  display: flex;
  align-items: flex-end;
  overflow: hidden;
}
.inv-header__bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 20%;
}
.inv-header__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(16,20,17,0.88) 0%, rgba(16,20,17,0.48) 40%, rgba(16,20,17,0.12) 78%, transparent 100%);
}
.inv-header__content {
  position: relative;
  z-index: 1;
  color: white;
  padding: var(--space-2xl) var(--space-lg);
  width: 100%;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
}
.inv-header__badge {
  display: inline-block;
  background: rgba(255,255,255,0.16);
  border: 1px solid rgba(255,255,255,0.3);
  backdrop-filter: blur(6px);
  padding: 0.3rem 0.9rem;
  border-radius: var(--radius-full);
  font-size: 0.78rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}
.inv-header__label {
  font-style: italic;
  color: var(--theme-accent-lt, #E8C97A);
  letter-spacing: 0.08em;
  font-size: 0.95rem;
}
.inv-header__names {
  font-size: clamp(2.1rem, 6vw, 3.6rem);
  font-weight: 600;
  text-shadow: 0 2px 20px rgba(0,0,0,0.45);
  line-height: 1.2;
}
.inv-header__amp {
  font-style: italic;
  color: var(--theme-accent-lt, #E8C97A);
  margin-inline: 0.3em;
}
.inv-header__date { opacity: 0.9; font-size: 0.95rem; }
.inv-header__guest {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  border: 1px solid rgba(255,255,255,0.3);
  backdrop-filter: blur(6px);
  background: rgba(255,255,255,0.12);
  padding: 0.45rem 1.35rem;
  border-radius: var(--radius-full);
  font-size: 0.84rem;
  margin-top: var(--space-sm);
}

/* ── Person / Mempelai Portrait Section ── */
.inv-person { background: var(--theme-bg); }
.inv-person__subtitle {
  color: var(--theme-muted);
  max-width: 520px;
  margin-inline: auto;
  margin-bottom: var(--space-xl);
  font-size: 0.95rem;
}
.person-frame {
  display: flex;
  justify-content: center;
  margin-bottom: var(--space-lg);
}
.person-frame__arch {
  width: clamp(210px, 55vw, 290px);
  aspect-ratio: 3 / 3.7;
  border-radius: 999px 999px 24px 24px;
  padding: 8px;
  border: 2px solid var(--theme-accent);
  background: var(--theme-bg-alt);
  box-shadow: 0 18px 42px rgba(0,0,0,0.12);
}
.person-frame__arch img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  border-radius: 999px 999px 16px 16px;
}
.inv-person__names {
  font-size: clamp(1.85rem, 4.5vw, 2.6rem);
  color: var(--theme-primary-dk);
  margin-bottom: var(--space-xs);
}
.inv-person__amp {
  font-style: italic;
  color: var(--theme-accent);
  margin-inline: 0.25em;
}
.inv-person__place {
  color: var(--theme-muted);
  font-size: 0.95rem;
}

/* ── Ornamen ── */
.inv-ornament {
  font-size: 1.4rem;
  color: var(--theme-accent);
  margin-bottom: var(--space-md);
  letter-spacing: 0.3em;
}
.inv-ornament--large { font-size: 1.85rem; letter-spacing: 0.5em; }

/* ── Sambutan & Doa ── */
.inv-sambutan { background: var(--theme-bg-alt); }
.inv-sambutan__text {
  font-family: var(--font-heading);
  font-size: clamp(1.15rem, 2.6vw, 1.5rem);
  font-style: italic;
  color: var(--theme-text);
  max-width: 640px;
  margin-inline: auto;
  line-height: 1.75;
}
.prayer-box {
  max-width: 620px;
  margin: var(--space-xl) auto 0;
  padding: var(--space-xl);
  border: 1px solid var(--theme-primary-lt);
  background: var(--theme-bg);
}
.prayer-box__text {
  font-family: var(--font-heading);
  font-size: clamp(1.05rem, 2.2vw, 1.28rem);
  font-style: italic;
  color: var(--theme-text);
}

/* ── Countdown ── */
.inv-countdown { background: var(--theme-bg); }
.countdown__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(0.5rem, 2.2vw, 1rem);
  max-width: 520px;
  margin: var(--space-lg) auto 0;
}
.countdown__box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--theme-bg-alt);
  border: 1px solid rgba(0,0,0,0.05);
  border-radius: var(--radius-lg);
  padding: clamp(0.75rem, 2.5vw, 1.25rem) 0.35rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}
.countdown__num {
  font-family: var(--font-heading);
  font-size: clamp(1.75rem, 5vw, 2.8rem);
  font-weight: 600;
  color: var(--theme-primary);
  line-height: 1;
}
.countdown__unit {
  font-size: clamp(0.65rem, 1.8vw, 0.78rem);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--theme-muted);
  margin-top: var(--space-xs);
}
.countdown__passed {
  max-width: 440px;
  margin-inline: auto;
  padding: var(--space-xl);
  color: var(--theme-primary-dk);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}
.countdown__passed span { font-size: 2.5rem; }

/* ── Detail & Lokasi ── */
.inv-detail { background: var(--theme-bg-alt); }
.inv-detail__inner {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-lg);
  max-width: 780px;
  margin-inline: auto;
}
.inv-detail__card {
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-xs);
}
.inv-detail__icon { font-size: 2rem; margin-bottom: 0.25rem; }
.inv-detail__card h3 { font-size: 1.3rem; margin-bottom: 0.25rem; }
.inv-detail__strong { font-weight: 600; color: var(--theme-text); }
.btn-sm { padding: 0.5rem 1.1rem; font-size: 0.85rem; }

/* ── Timeline Acara ── */
.inv-events { background: var(--theme-bg); }
.inv-events h2,
.inv-rsvp-wa h2,
.inv-rsvp-form h2,
.inv-guestbook h2 {
  font-size: clamp(1.75rem, 4vw, 2.3rem);
}
.events__timeline {
  max-width: 620px;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  position: relative;
}
.events__timeline::before {
  content: '';
  position: absolute;
  left: 15px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--theme-primary-lt);
}
.event-item {
  display: flex;
  gap: var(--space-lg);
  align-items: flex-start;
  position: relative;
  padding-bottom: var(--space-lg);
}
.event-item:last-child { padding-bottom: 0; }
.event-item__dot {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--theme-primary);
  flex-shrink: 0;
  box-shadow: 0 0 0 4px var(--theme-bg), 0 0 0 6px var(--theme-primary-lt);
  margin-top: 1rem;
  position: relative;
  z-index: 1;
}
.event-item__content {
  flex: 1;
  padding: var(--space-lg);
}
.event-item__time {
  font-size: 0.82rem;
  color: var(--theme-primary);
  font-weight: 600;
  letter-spacing: 0.05em;
}
.event-item__content h3 {
  font-size: 1.25rem;
  margin-block: var(--space-xs);
}
.event-item__content p { font-size: 0.92rem; }

/* ── RSVP via WA ── */
.inv-rsvp-wa { background: var(--theme-bg-alt); }
.inv-rsvp-wa h2 { margin-bottom: var(--space-sm); }
.rsvp-wa__buttons {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  flex-wrap: wrap;
  margin-top: var(--space-xl);
}
.btn-lg { padding: 0.85rem 1.75rem; font-size: 0.98rem; }

/* ── RSVP Form (P2) ── */
.inv-rsvp-form { background: var(--theme-bg); }
.rsvp-form {
  max-width: 520px;
  margin-inline: auto;
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}
.form-group label {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--theme-text);
}
.form-group input[type="text"],
.form-group input[type="number"],
.form-group textarea {
  padding: 0.7rem 0.95rem;
  border: 1.5px solid var(--theme-primary-lt);
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: 0.95rem;
  color: var(--theme-text);
  background: var(--color-white);
  transition: border-color var(--transition);
  outline: none;
}
.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--theme-primary);
}
.form-group textarea { resize: vertical; min-height: 85px; }
.radio-group {
  display: flex;
  gap: var(--space-lg);
  flex-wrap: wrap;
}
.radio-label {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 400 !important;
}
.radio-label input { accent-color: var(--theme-primary); }
.rsvp-success { color: #25855a; font-weight: 600; font-size: 0.92rem; }
.rsvp-error   { color: #c0392b; font-weight: 600; font-size: 0.92rem; }

/* ── Buku Tamu ── */
.inv-guestbook { background: var(--theme-bg-alt); }
.guestbook__list {
  max-width: 620px;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}
.guestbook__item {
  display: flex;
  gap: var(--space-md);
  padding: var(--space-lg);
  align-items: flex-start;
}
.guestbook__avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--theme-primary);
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.guestbook__content { flex: 1; }
.guestbook__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  flex-wrap: wrap;
  margin-bottom: 0.25rem;
}
.guestbook__name { font-weight: 600; }
.guestbook__message { font-size: 0.92rem; color: var(--theme-muted); }
.guestbook__status { font-size: 0.78rem; font-weight: 600; }
.status--hadir { color: #25855a; }
.status--tidak_hadir { color: var(--theme-muted); }

/* ── Footer Undangan ── */
.inv-footer { background: var(--theme-bg); }
.inv-footer h2 {
  font-size: clamp(1.6rem, 4vw, 2.2rem);
  margin-bottom: var(--space-xs);
}
.inv-footer__actions {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  flex-wrap: wrap;
  margin-top: var(--space-xl);
}
.inv-footer__credit {
  margin-top: var(--space-xl);
  font-size: 0.82rem;
  color: var(--theme-muted);
}
.inv-footer__credit a { color: var(--theme-primary); font-weight: 600; }

/* ── Section label override ── */
.section-label {
  display: inline-block;
  color: var(--theme-primary);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: var(--space-xs);
}

/* ── Responsive Tablet & Mobile ── */
@media (max-width: 640px) {
  .inv-detail__inner { grid-template-columns: 1fr; }
  .events__timeline::before { left: 13px; }
  .event-item { gap: var(--space-md); }
  .event-item__dot { width: 28px; height: 28px; }
  .rsvp-wa__buttons .btn { width: 100%; }
}
</style>
