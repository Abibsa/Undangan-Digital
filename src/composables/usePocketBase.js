/**
 * composables/usePocketBase.js
 * Thin wrapper untuk fetch ke PocketBase.
 * Semua request lewat /api supaya Caddy bisa proxy ke PocketBase.
 */

const BASE = '/api'

export function usePocketBase() {
  /**
   * Ambil satu undangan berdasarkan slug.
   * Filter: aktif = true (hanya undangan yang aktif tampil ke publik)
   */
  async function getInvitation(slug) {
    const params = new URLSearchParams({
      filter: `slug="${slug}" && aktif=true`,
      expand: 'events_via_invitation'
    })
    const res = await fetch(`${BASE}/collections/invitations/records?${params}`)
    if (!res.ok) throw new Error('Gagal mengambil data undangan')
    const data = await res.json()
    return data.items?.[0] ?? null
  }

  /**
   * Ambil rangkaian acara untuk satu undangan
   */
  async function getEvents(invitationId) {
    const params = new URLSearchParams({
      filter: `invitation="${invitationId}"`,
      sort: 'waktu'
    })
    const res = await fetch(`${BASE}/collections/events/records?${params}`)
    if (!res.ok) throw new Error('Gagal mengambil data acara')
    const data = await res.json()
    return data.items ?? []
  }

  /**
   * Ambil buku tamu (ucapan publik) untuk satu undangan
   */
  async function getRsvps(invitationId) {
    const params = new URLSearchParams({
      filter: `invitation="${invitationId}"`,
      sort: '-created',
      fields: 'id,nama_tamu,ucapan,status,created'
    })
    const res = await fetch(`${BASE}/collections/rsvps/records?${params}`)
    if (!res.ok) throw new Error('Gagal mengambil buku tamu')
    const data = await res.json()
    return data.items ?? []
  }

  /**
   * Kirim RSVP baru
   */
  async function submitRsvp(payload) {
    const res = await fetch(`${BASE}/collections/rsvps/records`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.message || 'Gagal mengirim RSVP')
    }
    return res.json()
  }

  /**
   * URL file PocketBase (cover, musik)
   */
  function fileUrl(collectionId, recordId, filename) {
    if (!filename) return null
    return `${BASE}/files/${collectionId}/${recordId}/${filename}`
  }

  return { getInvitation, getEvents, getRsvps, submitRsvp, fileUrl }
}

