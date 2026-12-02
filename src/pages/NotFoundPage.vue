<template>
  <div class="notfound">
    <div class="notfound__inner">
      <span class="notfound__icon">404</span>
      <h1>Halaman Tidak Ditemukan</h1>
      <p class="text-muted">Halaman yang Anda cari tidak ada atau sudah dipindahkan.</p>
      <a href="/" class="btn btn-primary" style="margin-top:1.5rem">← Kembali ke Beranda</a>
    </div>
  </div>
</template>

<style scoped>
.notfound {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-cream);
  padding: var(--space-xl);
}
.notfound__inner {
  text-align: center;
  max-width: 400px;
}
.notfound__icon {
  display: block;
  font-family: var(--font-serif);
  font-size: 5rem;
  color: var(--color-primary-lt);
  margin-bottom: var(--space-lg);
}
.notfound__inner h1 {
  font-size: 1.8rem;
  margin-bottom: var(--space-sm);
}
</style>

