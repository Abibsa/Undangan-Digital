<template>
  <!-- ══════════════════════════════════════════════
       LANDING PAGE JASA UNDANGAN DIGITAL
       Responsif: HP (360px+), Tablet (768px+), Laptop/Desktop
       ══════════════════════════════════════════════ -->
  <div class="landing">

    <!-- ── Navbar ── -->
    <nav class="navbar">
      <div class="container navbar__inner">
        <a class="navbar__brand" href="/">
          <span class="navbar__logo">✦</span>
          <span>Undangan<strong>Digital</strong></span>
        </a>

        <div class="navbar__links">
          <a href="#keunggulan">Keunggulan</a>
          <a href="#paket">Paket</a>
          <a href="#cara-pesan">Cara Pesan</a>
          <a href="#contoh">Contoh</a>
          <a :href="ctaWa" class="btn btn-primary btn-sm" target="_blank" rel="noopener">Pesan Sekarang</a>
        </div>

        <button
          class="navbar__toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-label="Toggle menu navigasi"
          @click="menuOpen = !menuOpen"
        >
          <span>{{ menuOpen ? '✕' : '☰' }}</span>
        </button>
      </div>

      <!-- Mobile Drawer -->
      <div v-if="menuOpen" class="navbar__mobile">
        <a href="#keunggulan" @click="menuOpen = false">Keunggulan</a>
        <a href="#paket" @click="menuOpen = false">Paket &amp; Harga</a>
        <a href="#cara-pesan" @click="menuOpen = false">Cara Pesan</a>
        <a href="#contoh" @click="menuOpen = false">Contoh Undangan</a>
        <a :href="ctaWa" class="btn btn-primary btn-sm" target="_blank" rel="noopener" @click="menuOpen = false">
          Pesan Sekarang
        </a>
      </div>
    </nav>

    <!-- ── Hero ── -->
    <section class="hero">
      <div class="hero__bg-ornament" aria-hidden="true">
        <span>✦</span><span>✦</span><span>✦</span>
      </div>
      <div class="container hero__grid">
        <div class="hero__content">
          <p class="hero__badge fade-up">🌿 Undangan Digital Modern</p>
          <h1 class="hero__title fade-up">
            Rayakan Momen Berharga<br><em>dengan Sentuhan Elegan</em>
          </h1>
          <p class="hero__sub fade-up">
            Undangan digital estetik untuk pernikahan, ulang tahun, dan aqiqah.
            Subdomain khusus atas nama Anda sendiri, cepat dibuka di HP, tablet, maupun laptop.
          </p>
          <div class="hero__actions fade-up">
            <a :href="ctaWa" class="btn btn-gold btn-lg" target="_blank" rel="noopener">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.918-1.422A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
              Hubungi via WhatsApp
            </a>
            <a href="#contoh" class="btn btn-outline btn-lg">Lihat Contoh →</a>
          </div>
          <div class="hero__highlights fade-up">
            <span>✓ Subdomain Pribadi</span>
            <span>✓ Siap 1–2 Hari</span>
            <span>✓ HTTPS Aman</span>
          </div>
        </div>

        <!-- Phone Mockup Preview -->
        <div class="hero__preview fade-up">
          <div class="phone-mockup">
            <div class="phone-mockup__notch"></div>
            <div class="phone-mockup__screen">
              <img
                src="/images/andi-sari.jpg"
                alt="Preview Undangan Pernikahan Andi dan Sari"
                class="phone-mockup__img"
              />
              <div class="phone-mockup__overlay">
                <span class="phone-mockup__tag">The Wedding of</span>
                <h2 class="serif">Andi &amp; Sari</h2>
                <p>15 Februari 2027</p>
                <a :href="exampleUrl('andi-sari')" class="phone-mockup__btn" target="_blank" rel="noopener">
                  Buka Undangan
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#F5F0E8"/>
        </svg>
      </div>
    </section>

    <!-- ── Keunggulan ── -->
    <section id="keunggulan" class="section keunggulan">
      <div class="container">
        <div class="section-header text-center">
          <p class="section-label">Mengapa Kami?</p>
          <h2>Keunggulan Undangan Digital</h2>
          <p class="text-muted">Dirancang ringan dan responsif untuk semua perangkat tamu Anda</p>
        </div>
        <div class="keunggulan__grid">
          <div v-for="item in keunggulan" :key="item.title" class="keunggulan__card card">
            <div class="keunggulan__icon-wrap">{{ item.icon }}</div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Paket & Harga ── -->
    <section id="paket" class="section paket">
      <div class="container">
        <div class="section-header text-center">
          <p class="section-label">Harga Terjangkau</p>
          <h2>Pilih Paket yang Cocok</h2>
          <p class="text-muted">Semua paket sudah termasuk hosting &amp; subdomain sendiri</p>
        </div>
        <div class="paket__grid">
          <div
            v-for="paket in pakets"
            :key="paket.name"
            class="paket__card card"
            :class="{ 'paket__card--featured': paket.featured }"
          >
            <div v-if="paket.featured" class="paket__badge">⭐ Terpopuler</div>
            <div class="paket__header">
              <span class="paket__icon">{{ paket.icon }}</span>
              <h3>{{ paket.name }}</h3>
              <p class="paket__price">{{ paket.price }}</p>
              <p class="text-muted" style="font-size:0.85rem">{{ paket.desc }}</p>
            </div>
            <ul class="paket__features">
              <li v-for="f in paket.features" :key="f">
                <span class="check">✓</span> {{ f }}
              </li>
            </ul>
            <a :href="waLink(paket.name)" class="btn btn-whatsapp" target="_blank" rel="noopener">
              Pesan Paket Ini
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Cara Pesan ── -->
    <section id="cara-pesan" class="section cara-pesan">
      <div class="container">
        <div class="section-header text-center">
          <p class="section-label">Mudah &amp; Cepat</p>
          <h2>Cara Pesan</h2>
          <p class="text-muted">Hanya 3 langkah hingga undangan siap dibagikan</p>
        </div>
        <div class="cara-pesan__steps">
          <div v-for="(step, i) in steps" :key="i" class="cara-pesan__step card">
            <div class="cara-pesan__number">{{ i + 1 }}</div>
            <div class="cara-pesan__content">
              <h3>{{ step.title }}</h3>
              <p>{{ step.desc }}</p>
            </div>
          </div>
        </div>
        <div class="text-center" style="margin-top: var(--space-2xl)">
          <a :href="ctaWa" class="btn btn-whatsapp btn-lg" target="_blank" rel="noopener">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.918-1.422A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
            Chat WhatsApp Sekarang
          </a>
        </div>
      </div>
    </section>

    <!-- ── Contoh Undangan ── -->
    <section id="contoh" class="section contoh">
      <div class="container">
        <div class="section-header text-center">
          <p class="section-label">Preview Langsung</p>
          <h2>Contoh Undangan Kami</h2>
          <p class="text-muted">Klik kartu untuk melihat contoh undangan yang sudah jadi</p>
        </div>
        <div class="contoh__grid">
          <a
            v-for="ex in examples"
            :key="ex.slug"
            :href="exampleUrl(ex.slug)"
            class="contoh__card card"
            target="_blank"
            rel="noopener"
          >
            <div class="contoh__cover">
              <img :src="ex.image" :alt="ex.title" loading="lazy" />
              <span class="contoh__pill">{{ ex.type }}</span>
            </div>
            <div class="contoh__info">
              <h3>{{ ex.title }}</h3>
              <p class="text-muted">{{ ex.tanggal }} · {{ ex.lokasi }}</p>
              <span class="contoh__sub">{{ ex.slug }}.{{ mainDomain }}</span>
              <span class="contoh__cta">Lihat Undangan →</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- ── Footer ── -->
    <footer class="footer">
      <div class="container footer__inner">
        <div class="footer__brand">
          <span class="footer__logo-row">
            <span class="navbar__logo">✦</span>
            <span>Undangan<strong>Digital</strong></span>
          </span>
          <p>Undangan digital elegan &amp; ringan untuk pernikahan, ulang tahun, dan aqiqah.</p>
        </div>
        <div class="footer__links">
          <h4>Menu</h4>
          <a href="#keunggulan">Keunggulan</a>
          <a href="#paket">Paket &amp; Harga</a>
          <a href="#cara-pesan">Cara Pesan</a>
          <a href="#contoh">Contoh</a>
        </div>
        <div class="footer__contact">
          <h4>Kontak</h4>
          <a :href="ctaWa" target="_blank" rel="noopener">
            📱 WhatsApp: +{{ waNumber }}
          </a>
          <p>📧 halo@{{ mainDomain }}</p>
          <p>⏰ Senin–Sabtu, 08.00–21.00 WIB</p>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© {{ new Date().getFullYear() }} UndanganDigital. Dibuat dengan ❤️ untuk momen berharga Anda.</p>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { waLink as makeWaLink } from '@/utils/format.js'

const menuOpen   = ref(false)
const mainDomain = import.meta.env.VITE_MAIN_DOMAIN || 'domainku.my.id'
const waNumber   = import.meta.env.VITE_WA_NUMBER   || '628123456789'

const ctaWa = makeWaLink(waNumber, 'Halo, saya ingin memesan undangan digital. Boleh saya tanya-tanya dulu?')

function waLink(paketName) {
  return makeWaLink(waNumber, `Halo, saya tertarik dengan Paket ${paketName}. Boleh saya tanya lebih lanjut?`)
}

function exampleUrl(slug) {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return `/?slug=${slug}`
  }
  return `https://${slug}.${mainDomain}`
}

const keunggulan = [
  {
    icon: '📱',
    title: 'Responsif Semua Layar',
    desc: 'Tampil rapi dan nyaman dibuka di HP, tablet, maupun laptop tanpa perlu zoom.'
  },
  {
    icon: '🌿',
    title: 'Subdomain Khusus',
    desc: 'Tautan elegan seperti andi-sari.domain.my.id dengan sertifikat HTTPS otomatis.'
  },
  {
    icon: '⚡',
    title: 'Cepat & Ringan',
    desc: 'Dimuat dalam hitungan detik bahkan di jaringan seluler lambat sekalipun.'
  },
  {
    icon: '🎨',
    title: 'Tema Sesuai Acara',
    desc: 'Pilihan tema nikah, ulang tahun, dan aqiqah dengan tipografi berkarakter.'
  }
]

const pakets = [
  {
    name: 'Basic',
    icon: '🌸',
    price: 'Rp 75.000',
    desc: 'Cocok untuk acara sederhana',
    featured: false,
    features: [
      'Subdomain sendiri (nama.domain.my.id)',
      'Foto cover & profil acara',
      'Countdown hari H otomatis',
      'Detail & rangkaian acara',
      'Tombol Google Maps',
      'Konfirmasi via WhatsApp',
      'Aktif 6 bulan'
    ]
  },
  {
    name: 'Standar',
    icon: '💐',
    price: 'Rp 125.000',
    desc: 'Paling banyak dipilih',
    featured: true,
    features: [
      'Semua fitur Basic',
      'Form RSVP online real-time',
      'Buku tamu / ucapan digital',
      'Musik latar opsional',
      'Tombol Tambah ke Kalender',
      'Nama tamu personal di URL (?to=)',
      'Aktif 1 tahun'
    ]
  },
  {
    name: 'Premium',
    icon: '👑',
    price: 'Rp 200.000',
    desc: 'Pengalaman terbaik & lengkap',
    featured: false,
    features: [
      'Semua fitur Standar',
      'Kustomisasi warna & tipografi',
      'Foto & musik unggahan khusus',
      'Revisi desain 2×',
      'Support prioritas via WhatsApp',
      'Aktif 2 tahun'
    ]
  }
]

const steps = [
  {
    title: 'Hubungi Kami',
    desc: 'Chat WhatsApp dan pilih tema acara—pernikahan, ulang tahun, atau aqiqah.'
  },
  {
    title: 'Kirim Data & Foto',
    desc: 'Kirimkan detail tanggal, lokasi, rangkaian acara, serta foto utama.'
  },
  {
    title: 'Undangan Siap!',
    desc: 'Subdomain Anda aktif dalam 1–2 hari kerja dan siap dibagikan ke tamu.'
  }
]

const examples = [
  {
    slug: 'andi-sari',
    type: '💍 Pernikahan',
    title: 'Andi & Sari',
    tanggal: '15 Februari 2027',
    lokasi: 'Jakarta Pusat',
    image: '/images/andi-sari.jpg'
  },
  {
    slug: 'rina-budi',
    type: '💍 Pernikahan',
    title: 'Rina & Budi',
    tanggal: '8 Maret 2027',
    lokasi: 'Puncak, Bogor',
    image: '/images/rina-budi.jpg'
  },
  {
    slug: 'aqiqah-zahra',
    type: '🌙 Aqiqah',
    title: 'Aqiqah Zahra',
    tanggal: '20 April 2027',
    lokasi: 'Tangerang Selatan',
    image: '/images/aqiqah-zahra.jpg'
  },
  {
    slug: 'ultah-ayla',
    type: '🎂 Ulang Tahun',
    title: 'Ultah Ayla ke-7',
    tanggal: '10 Mei 2027',
    lokasi: 'Jakarta Selatan',
    image: '/images/ultah-ayla.jpg'
  }
]
</script>

<style scoped>
/* ── Navbar ── */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-cream-dk);
}
.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 0.85rem;
}
.navbar__brand {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: 1.15rem;
  color: var(--color-text);
  text-decoration: none;
}
.navbar__logo { color: var(--color-primary); font-size: 1.35rem; }
.navbar__links {
  display: flex;
  align-items: center;
  gap: var(--space-xl);
}
.navbar__links a:not(.btn) {
  color: var(--color-text-muted);
  font-size: 0.92rem;
  font-weight: 500;
  transition: color var(--transition);
}
.navbar__links a:not(.btn):hover { color: var(--color-primary); }
.navbar__toggle {
  display: none;
  background: var(--color-cream);
  color: var(--color-text);
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  font-size: 1.2rem;
  align-items: center;
  justify-content: center;
}
.navbar__mobile {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-lg) var(--space-lg);
  background: var(--color-white);
  border-top: 1px solid var(--color-cream-dk);
}
.navbar__mobile a:not(.btn) {
  padding: 0.5rem 0;
  font-weight: 500;
  color: var(--color-text);
  border-bottom: 1px solid var(--color-cream);
}
.btn-sm { padding: 0.55rem 1.25rem; font-size: 0.85rem; }

/* ── Hero ── */
.hero {
  position: relative;
  padding-top: 5.5rem;
  background: linear-gradient(155deg, #243D29 0%, #3F6146 42%, #6B8F71 82%, #97B69D 100%);
  overflow: hidden;
}
.hero__bg-ornament {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-around;
  font-size: 9rem;
  color: rgba(255,255,255,0.035);
  pointer-events: none;
  user-select: none;
}
.hero__grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: var(--space-2xl);
  align-items: center;
  padding-block: var(--space-2xl) var(--space-xl);
}
.hero__content,
.hero__preview {
  min-width: 0;
}
.hero__content { color: var(--color-white); }
.hero__badge {
  display: inline-block;
  background: rgba(255,255,255,0.14);
  border: 1px solid rgba(255,255,255,0.28);
  backdrop-filter: blur(6px);
  padding: 0.4rem 1rem;
  border-radius: var(--radius-full);
  font-size: 0.85rem;
  margin-bottom: var(--space-lg);
}
.hero__title {
  font-size: clamp(2.1rem, 4.5vw, 3.6rem);
  font-family: var(--font-serif);
  font-weight: 600;
  line-height: 1.15;
  margin-bottom: var(--space-md);
}
.hero__title em {
  font-style: italic;
  color: var(--color-gold-lt);
}
.hero__sub {
  font-size: clamp(0.95rem, 1.5vw, 1.08rem);
  color: rgba(255,255,255,0.88);
  margin-bottom: var(--space-xl);
  max-width: 540px;
}
.hero__actions {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
}
.btn-lg { padding: 0.9rem 1.85rem; font-size: 0.98rem; }
.hero .btn-outline {
  border-color: rgba(255,255,255,0.6);
  color: white;
}
.hero .btn-outline:hover {
  background: rgba(255,255,255,0.16);
  border-color: white;
}
.hero__highlights {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  margin-top: var(--space-xl);
  font-size: 0.85rem;
  color: rgba(255,255,255,0.85);
}

/* ── Phone Mockup ── */
.hero__preview {
  display: flex;
  justify-content: center;
}
.phone-mockup {
  width: 270px;
  aspect-ratio: 9 / 17.5;
  background: #1C231D;
  border-radius: 36px;
  padding: 10px;
  box-shadow: 0 24px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.16);
  position: relative;
}
.phone-mockup__notch {
  position: absolute;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  width: 78px;
  height: 18px;
  background: #1C231D;
  border-radius: 999px;
  z-index: 3;
}
.phone-mockup__screen {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 28px;
  overflow: hidden;
  background: #2D4A32;
}
.phone-mockup__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}
.phone-mockup__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(20,30,22,0.88) 12%, rgba(20,30,22,0.22) 60%, rgba(20,30,22,0.35) 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding: 1.75rem 1.25rem;
  color: white;
  text-align: center;
  gap: 0.35rem;
}
.phone-mockup__tag {
  font-size: 0.68rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-gold-lt);
}
.phone-mockup__overlay h2 {
  font-size: 2rem;
  line-height: 1.1;
}
.phone-mockup__overlay p {
  font-size: 0.82rem;
  opacity: 0.85;
  margin-bottom: 0.5rem;
}
.phone-mockup__btn {
  display: inline-block;
  padding: 0.5rem 1.15rem;
  border-radius: 999px;
  background: rgba(255,255,255,0.2);
  border: 1px solid rgba(255,255,255,0.65);
  backdrop-filter: blur(4px);
  color: white;
  font-size: 0.78rem;
  font-weight: 600;
  transition: background var(--transition);
}
.phone-mockup__btn:hover { background: rgba(255,255,255,0.32); }

.hero__wave {
  margin-top: auto;
  line-height: 0;
}
.hero__wave svg { width: 100%; height: 70px; }

/* ── Section header ── */
.section-header { margin-bottom: var(--space-2xl); }
.section-label {
  display: inline-block;
  color: var(--color-primary);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: var(--space-xs);
}
.section-header h2 {
  font-size: clamp(1.85rem, 3.2vw, 2.5rem);
  margin-bottom: var(--space-xs);
}

.keunggulan__card,
.paket__card,
.cara-pesan__step,
.contoh__card {
  min-width: 0;
}

/* ── Keunggulan ── */
.keunggulan { background: var(--color-cream); }
.keunggulan__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
}
.keunggulan__card {
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  transition: transform var(--transition), box-shadow var(--transition);
}
.keunggulan__card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 26px rgba(0,0,0,0.1);
}
.keunggulan__icon-wrap {
  width: 50px;
  height: 50px;
  border-radius: 14px;
  background: var(--color-cream);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.55rem;
  margin-bottom: var(--space-xs);
}
.keunggulan__card h3 { font-size: 1.2rem; }
.keunggulan__card p  { color: var(--color-text-muted); font-size: 0.9rem; }

/* ── Paket ── */
.paket { background: var(--color-white); }
.paket__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
  align-items: stretch;
}
.paket__card {
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  position: relative;
  border: 1px solid var(--color-cream-dk);
  overflow: visible;
  transition: transform var(--transition), box-shadow var(--transition);
}
.paket__card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 26px rgba(0,0,0,0.1);
}
.paket__card--featured {
  border: 2px solid var(--color-primary);
  background: linear-gradient(to bottom, #FAF8F3, #FFFFFF);
}
.paket__badge {
  position: absolute;
  top: -13px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--color-primary);
  color: white;
  padding: 0.25rem 1rem;
  border-radius: var(--radius-full);
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
}
.paket__header { text-align: center; }
.paket__icon { font-size: 2.3rem; }
.paket__header h3 { font-size: 1.35rem; margin-block: var(--space-xs); }
.paket__price {
  font-family: var(--font-serif);
  font-size: 2.1rem;
  font-weight: 600;
  color: var(--color-primary);
}
.paket__features {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  flex: 1;
}
.paket__features li { font-size: 0.9rem; display: flex; gap: var(--space-sm); }
.check { color: var(--color-primary); font-weight: 700; flex-shrink: 0; }
.paket__card .btn-whatsapp { text-align: center; justify-content: center; }

/* ── Cara Pesan ── */
.cara-pesan { background: var(--color-cream); }
.cara-pesan__steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}
.cara-pesan__step {
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-sm);
}
.cara-pesan__number {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: var(--color-primary);
  color: white;
  font-size: 1.4rem;
  font-family: var(--font-serif);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-xs);
  box-shadow: 0 4px 16px rgba(107,143,113,0.35);
}
.cara-pesan__content h3 { font-size: 1.2rem; margin-bottom: var(--space-xs); }
.cara-pesan__content p  { font-size: 0.9rem; color: var(--color-text-muted); }

/* ── Contoh ── */
.contoh { background: var(--color-white); }
.contoh__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
}
.contoh__card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  border: 1px solid var(--color-cream-dk);
  transition: transform var(--transition), box-shadow var(--transition);
}
.contoh__card:hover {
  transform: translateY(-6px);
  box-shadow: 0 14px 32px rgba(0,0,0,0.12);
}
.contoh__cover {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--color-cream);
}
.contoh__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  transition: transform 0.5s ease;
}
.contoh__card:hover .contoh__cover img {
  transform: scale(1.06);
}
.contoh__pill {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(6px);
  color: var(--color-text);
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.78rem;
  font-weight: 600;
}
.contoh__info {
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  flex: 1;
}
.contoh__info h3 { font-size: 1.4rem; }
.contoh__sub {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  font-family: monospace;
  overflow-wrap: anywhere;
}
.contoh__cta {
  margin-top: auto;
  padding-top: var(--space-sm);
  color: var(--color-primary);
  font-weight: 600;
  font-size: 0.9rem;
}

/* ── Footer ── */
.footer {
  background: #243328;
  color: rgba(255,255,255,0.78);
}
.footer__inner {
  display: grid;
  grid-template-columns: 1.2fr 0.9fr 1fr;
  gap: var(--space-2xl);
  padding-block: var(--space-3xl);
}
.footer__brand {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}
.footer__logo-row {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: 1.15rem;
  color: white;
}
.footer__brand p { font-size: 0.88rem; max-width: 300px; }
.footer__links,
.footer__contact {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}
.footer__links h4,
.footer__contact h4 {
  color: white;
  font-family: var(--font-sans);
  font-size: 0.82rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: var(--space-xs);
}
.footer__links a,
.footer__contact a,
.footer__contact p { font-size: 0.9rem; }
.footer__links a:hover,
.footer__contact a:hover { color: var(--color-primary-lt); }
.footer__bottom {
  text-align: center;
  padding: var(--space-lg);
  border-top: 1px solid rgba(255,255,255,0.1);
  font-size: 0.85rem;
}

/* ── Desktop Scale for Featured Package ── */
@media (min-width: 1024px) {
  .paket__card--featured { transform: scale(1.03); }
  .paket__card--featured:hover { transform: scale(1.03) translateY(-4px); }
}

/* ── Tablet (max 1023px) ── */
@media (max-width: 1023px) {
  .hero__grid { grid-template-columns: 1fr 0.85fr; gap: var(--space-xl); }
  .keunggulan__grid { grid-template-columns: repeat(2, 1fr); }
  .paket__grid { grid-template-columns: repeat(2, 1fr); }
  .paket__grid .paket__card:last-child { grid-column: 1 / -1; max-width: 420px; width: 100%; justify-self: center; }
  .contoh__grid { grid-template-columns: repeat(2, 1fr); }
}

/* ── Mobile / HP (max 767px) ── */
@media (max-width: 767px) {
  .navbar__links { display: none; }
  .navbar__toggle { display: flex; }
  .hero { padding-top: 4.75rem; }
  .hero__grid { grid-template-columns: 1fr; text-align: center; padding-block: var(--space-xl); }
  .hero__sub { margin-inline: auto; }
  .hero__actions { justify-content: center; }
  .hero__highlights { justify-content: center; }
  .phone-mockup { width: 235px; }
  .keunggulan__grid,
  .paket__grid,
  .cara-pesan__steps,
  .contoh__grid { grid-template-columns: 1fr; }
  .paket__grid .paket__card:last-child { max-width: none; }
  .footer__inner { grid-template-columns: 1fr; gap: var(--space-xl); padding-block: var(--space-2xl); }
}
</style>
