/**
 * composables/useCountdown.js
 * Hitung mundur ke tanggal acara, diupdate setiap detik.
 * Menerima string atau Ref/ComputedRef, dan menormalisasi format tanggal PocketBase (spasi -> T) agar aman di iOS Safari.
 */
import { ref, unref, watch, onMounted, onUnmounted } from 'vue'

function parseTargetMs(val) {
  if (!val) return NaN
  const normalized = String(val).trim().replace(' ', 'T')
  return new Date(normalized).getTime()
}

export function useCountdown(targetDateSource) {
  const days    = ref(0)
  const hours   = ref(0)
  const minutes = ref(0)
  const seconds = ref(0)
  const passed  = ref(false)
  let timer = null

  function update() {
    const target = parseTargetMs(unref(targetDateSource))
    if (Number.isNaN(target)) return

    const diff = target - Date.now()
    if (diff <= 0) {
      passed.value = true
      days.value = hours.value = minutes.value = seconds.value = 0
      return
    }

    passed.value  = false
    days.value    = Math.floor(diff / 86400000)
    hours.value   = Math.floor((diff % 86400000) / 3600000)
    minutes.value = Math.floor((diff % 3600000)  / 60000)
    seconds.value = Math.floor((diff % 60000)    / 1000)
  }

  watch(() => unref(targetDateSource), update, { immediate: true })

  onMounted(() => {
    update()
    timer = setInterval(update, 1000)
  })

  onUnmounted(() => clearInterval(timer))

  return { days, hours, minutes, seconds, passed }
}
