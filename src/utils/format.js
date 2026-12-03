/**
 * utils/format.js
 * Helper format tanggal, waktu, dan teks Indonesia
 */

/** Parse tanggal aman untuk Chrome, Firefox, dan iOS Safari */
function parseDate(dateStr) {
  if (!dateStr) return null
  const d = new Date(String(dateStr).trim().replace(' ', 'T'))
  return Number.isNaN(d.getTime()) ? null : d
}

/** Format: Sabtu, 12 April 2025 */
export function formatDate(dateStr) {
  const d = parseDate(dateStr)
  if (!d) return '-'
  return d.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

/** Format: 09.00 WIB */
export function formatTime(dateStr) {
  const d = parseDate(dateStr)
  if (!d) return '-'
  return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB'
}

/** Buat pesan WhatsApp yang sudah di-encode */
export function waLink(number, message) {
  const clean = number.replace(/\D/g, '').replace(/^0/, '62')
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`
}

/** Buat link Google Calendar */
export function calendarLink(title, startDateStr, location) {
  const start = parseDate(startDateStr)
  if (!start) return '#'
  const end = new Date(start.getTime() + 3 * 3600 * 1000) // +3 jam
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${fmt(start)}/${fmt(end)}`,
    location: location || '',
    sf: 'true',
    output: 'xml'
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

/** Pad angka dengan leading zero */
export function pad(n) {
  return String(n).padStart(2, '0')
}
