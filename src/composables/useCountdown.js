/**
 * composables/useCountdown.js
 * Hitung mundur ke tanggal acara, diupdate setiap detik.
 */
import { ref, onMounted, onUnmounted, computed } from 'vue'

export function useCountdown(targetDateStr) {
  const days    = ref(0)
  const hours   = ref(0)
  const minutes = ref(0)
  const seconds = ref(0)
  const passed  = ref(false)
  let timer = null

  function update() {
    const now    = Date.now()
    const target = new Date(targetDateStr).getTime()
    const diff   = target - now

    if (diff <= 0) {
      passed.value = true
      days.value = hours.value = minutes.value = seconds.value = 0
      clearInterval(timer)
      return
    }

    days.value    = Math.floor(diff / 86400000)
    hours.value   = Math.floor((diff % 86400000) / 3600000)
    minutes.value = Math.floor((diff % 3600000)  / 60000)
    seconds.value = Math.floor((diff % 60000)    / 1000)
  }

  onMounted(() => {
    update()
    timer = setInterval(update, 1000)
  })

  onUnmounted(() => clearInterval(timer))

  return { days, hours, minutes, seconds, passed }
}

