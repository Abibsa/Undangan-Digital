/**
 * utils/theme.js
 * Mengembalikan objek CSS variables dan label teks
 * sesuai tipe undangan: nikah / ulang_tahun / aqiqah
 */

export const themes = {
  nikah: {
    '--theme-primary':    '#6B8F71',
    '--theme-primary-dk': '#4A6B50',
    '--theme-primary-lt': '#A8C5AD',
    '--theme-bg':         '#F5F0E8',
    '--theme-bg-alt':     '#EDE5D0',
    '--theme-accent':     '#C9A84C',
    '--theme-accent-lt':  '#E8C97A',
    '--theme-text':       '#3A3530',
    '--theme-muted':      '#7A706A',
    '--font-heading':     "'Cormorant Garamond', Georgia, serif",
    '--font-body':        "'Inter', system-ui, sans-serif",

    label:          'The Wedding of',
    badge:          'Pernikahan',
    coverBadge:     '💍',
    rsvpLabel:      'Konfirmasi Kehadiran',
    openCta:        'Buka Undangan',
    countdownTitle: 'Menuju Hari Bahagia',
    personSectionTitle: 'Mempelai Berbahagia',
    personSubtitle: 'Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan kami:',
    greeting:       "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    prayerTitle:    '',
    prayerText:     ''
  },

  ulang_tahun: {
    '--theme-primary':    '#E85D8A',
    '--theme-primary-dk': '#C0366A',
    '--theme-primary-lt': '#F4A8C2',
    '--theme-bg':         '#FFF5F8',
    '--theme-bg-alt':     '#FFE8EF',
    '--theme-accent':     '#FFB347',
    '--theme-accent-lt':  '#FFD08A',
    '--theme-text':       '#3A2535',
    '--theme-muted':      '#7A5570',
    '--font-heading':     "'Nunito', system-ui, sans-serif",
    '--font-body':        "'Nunito', system-ui, sans-serif",

    label:          'Birthday Celebration',
    badge:          'Ulang Tahun',
    coverBadge:     '🎂',
    rsvpLabel:      'Konfirmasi Kehadiran',
    openCta:        'Lihat Undangan',
    countdownTitle: 'Hitung Mundur Pesta!',
    personSectionTitle: 'Yang Berulang Tahun',
    personSubtitle: 'Yuk rayakan momen seru dan penuh kebahagiaan bersama!',
    greeting:       'Hei! Kamu diundang ke perayaan spesial kami!',
    prayerTitle:    'Harapan & Keseruan',
    prayerText:     'Kehadiran serta doa terbaik dari teman-teman adalah hadiah terindah di hari istimewa ini.'
  },

  aqiqah: {
    '--theme-primary':    '#B07440',
    '--theme-primary-dk': '#8A5520',
    '--theme-primary-lt': '#D4A87A',
    '--theme-bg':         '#FDF8F0',
    '--theme-bg-alt':     '#F5EDE0',
    '--theme-accent':     '#5C8A5A',
    '--theme-accent-lt':  '#8AB888',
    '--theme-text':       '#3A2D20',
    '--theme-muted':      '#7A6050',
    '--font-heading':     "'Cormorant Garamond', Georgia, serif",
    '--font-body':        "'Inter', system-ui, sans-serif",

    label:          'Tasyakuran Aqiqah',
    badge:          'Aqiqah',
    coverBadge:     '🌙',
    rsvpLabel:      'Konfirmasi Kehadiran',
    openCta:        'Buka Undangan',
    countdownTitle: 'Menuju Hari Syukuran',
    personSectionTitle: 'Buah Hati Tercinta',
    personSubtitle: 'Dengan memohon rahmat dan keberkahan Allah SWT, kami mengundang Bapak/Ibu/Saudara/i pada acara Tasyakuran Aqiqah:',
    greeting:       'Bismillahirrahmanirrahim',
    prayerTitle:    'Doa Untuk Buah Hati',
    prayerText:     '“Ya Allah, jadikanlah anak ini anak yang sholehah, berbakti kepada kedua orang tua, cerdas, sehat walafiat, serta membawa keberkahan bagi keluarga dan sesama. Aamiin Ya Rabbal Alamin.”'
  }
}

export function getTheme(type) {
  return themes[type] ?? themes.nikah
}

/** Terapkan CSS variables ke element (default: document.documentElement) */
export function applyTheme(type, el = document.documentElement) {
  const theme = getTheme(type)
  for (const [key, val] of Object.entries(theme)) {
    if (key.startsWith('--')) el.style.setProperty(key, val)
  }
}
