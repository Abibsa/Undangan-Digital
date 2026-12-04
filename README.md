# 📱 Undangan Digital

Aplikasi undangan digital berbasis web untuk pernikahan, ulang tahun, dan aqiqah.  
Satu VPS · Satu PocketBase · Banyak klien lewat subdomain masing-masing.

**Tech stack:** Vue 3 + Vite · PocketBase · Caddy · Cloudflare DNS

---

## 🗂️ Struktur Proyek

```
undangan-digital/
├── src/
│   ├── composables/
│   │   ├── usePocketBase.js    # Fetch data dari PocketBase
│   │   └── useCountdown.js     # Hitung mundur hari H
│   ├── pages/
│   │   ├── LandingPage.vue     # Halaman jasa (domain utama)
│   │   ├── InvitationPage.vue  # Halaman undangan klien
│   │   └── NotFoundPage.vue    # 404
│   ├── utils/
│   │   ├── theme.js            # Tema warna per tipe acara
│   │   └── format.js           # Format tanggal, WA link, dsb
│   ├── styles/
│   │   └── global.css          # CSS global + design tokens
│   └── main.js                 # Entry point + router
├── pb_migrations/              # Migrasi skema PocketBase
│   ├── 1700000001_create_invitations.js
│   ├── 1700000002_create_events.js
│   ├── 1700000003_create_rsvps.js
│   └── 1700000004_seed_data.js  # Data contoh 3 klien
├── deploy/
│   ├── Caddyfile               # Konfigurasi web server
│   ├── pocketbase.service      # Systemd service
│   ├── setup-vps.sh            # Script install VPS
│   └── deploy.sh               # Script deploy frontend
├── .env.example                # Template variabel lingkungan
└── vite.config.js
```

---

## 🚀 Panduan Deployment (Tahap 1)

Ikuti langkah-langkah ini secara **berurutan**.

---

### LANGKAH 1 — Beli VPS & Domain

#### VPS (sekitar Rp 50.000/bulan)
Rekomendasi provider:
- **IDCloudHost** / **Niagahoster** / **DigitalOcean** / **Vultr**
- Spesifikasi minimal: 1 vCPU, 1 GB RAM, 20 GB SSD
- OS: **Ubuntu 22.04 LTS** atau 24.04 LTS

> [!IMPORTANT]
> Catat **IP Address VPS** setelah berhasil dibuat. Contoh: `103.x.x.x`

#### Domain .my.id (sekitar Rp 22.000/tahun)
- Beli di **Namecheap**, **Niagahoster**, **IDwebhost**, atau registrar lain
- Pilih ekstensi `.my.id` karena paling murah
- Contoh: `namamu.my.id`

---

### LANGKAH 2 — Daftar Cloudflare

1. Buka [cloudflare.com](https://cloudflare.com) → klik **Sign Up**
2. Daftar dengan email aktif
3. Verifikasi email
4. Klik **Add a Site** → masukkan domain kamu

---

### LANGKAH 3 — Hubungkan Domain ke Cloudflare

1. Setelah menambahkan domain di Cloudflare, kamu akan mendapat **2 nameserver** Cloudflare, contoh:
   ```
   aria.ns.cloudflare.com
   brad.ns.cloudflare.com
   ```
2. Login ke tempat kamu beli domain → cari pengaturan **Nameserver** / **DNS**
3. **Ganti** nameserver lama dengan 2 nameserver dari Cloudflare
4. Simpan perubahan
5. Tunggu propagasi DNS: **15 menit – 48 jam** (biasanya sudah aktif dalam 1 jam)
6. Di Cloudflare, status domain akan berubah menjadi **Active** ✓

---

### LANGKAH 4 — Tambah Record DNS di Cloudflare

Masuk ke dashboard Cloudflare → pilih domain kamu → klik tab **DNS**.

#### 4a. Tambah record DNS

Tambahkan record **A** berikut (satu per satu):

| Tipe | Nama | Konten (IP VPS) | Proxy |
|------|------|-----------------|-------|
| A | `@` (atau nama domain) | `103.x.x.x` | ☁️ Proxied |
| A | `andi-sari` | `103.x.x.x` | ☁️ Proxied |
| A | `rina-budi` | `103.x.x.x` | ☁️ Proxied |
| A | `aqiqah-zahra` | `103.x.x.x` | ☁️ Proxied |
| A | `admin` | `103.x.x.x` | ☁️ Proxied |

> [!TIP]
> **Cara cepat:** Kamu bisa pakai **satu record wildcard** `*` yang mengarah ke IP VPS, sehingga semua subdomain otomatis terdaftar tanpa harus menambah record satu per satu.
> 
> ```
> Tipe: A | Nama: * | Konten: 103.x.x.x | Proxy: ☁️ Proxied
> ```

#### 4b. Pengaturan SSL/TLS Cloudflare (WAJIB — hindari redirect loop)

Ini sering jadi penyebab masalah! Ikuti dengan teliti:

1. Di Cloudflare → masuk ke **SSL/TLS** → **Overview**
2. Set mode ke **Full** (bukan "Flexible", bukan "Full Strict")

| Mode | Penjelasan | Gunakan? |
|------|-----------|----------|
| Off | Tanpa HTTPS | ❌ Berbahaya |
| Flexible | HTTPS ke Cloudflare, HTTP ke VPS | ⚠️ Bisa loop dengan Caddy |
| **Full** | HTTPS ke Cloudflare, HTTPS ke VPS | ✅ **Ini yang benar** |
| Full (Strict) | Seperti Full + butuh sertifikat valid | ⚠️ Mungkin masalah saat setup awal |

> [!WARNING]
> Jika menggunakan mode **Flexible** bersama Caddy yang otomatis HTTPS, akan terjadi **redirect loop** (ERR_TOO_MANY_REDIRECTS). Pastikan pilih **Full**.

---

### LANGKAH 5 — Atur Alias SSH + Login & Jalankan setup-vps.sh

Supaya tidak perlu mengetik `root@IP_VPS` dan password berulang kali (sesuai praktik terbaik), buat **SSH Key** dan **SSH Alias** di `~/.ssh/config` laptopmu:

```bash
# 1. Buat SSH key (tekan Enter jika diminta passphrase)
ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519_vps

# 2. Daftarkan public key ke VPS (ganti 103.x.x.x dengan IP VPS-mu)
type ~/.ssh/id_ed25519_vps.pub | ssh root@103.x.x.x "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

Lalu tambahkan isi berikut ke file `~/.ssh/config`:

```sshconfig
Host vps-undangan
    HostName 103.x.x.x
    User root
    Port 22
    IdentityFile ~/.ssh/id_ed25519_vps
    IdentitiesOnly yes
```

Setelah itu, dari **terminal lokal** di folder proyek, cukup pakai alias `vps-undangan`:

```bash
# 1. Buat folder tujuan di VPS lalu upload deploy dan pb_migrations
ssh vps-undangan "mkdir -p ~/undangan-setup"
scp -r deploy pb_migrations vps-undangan:~/undangan-setup/

# 2. Login ke VPS via SSH (langsung masuk tanpa ketik IP & password)
ssh vps-undangan
```

**Sebelum menjalankan setup-vps.sh**, pastikan:
- Cek `PB_VERSION` di `~/undangan-setup/deploy/setup-vps.sh` (saat ini `0.37.2`, atau cek versi terbaru di [github.com/pocketbase/pocketbase/releases](https://github.com/pocketbase/pocketbase/releases))
- File `~/undangan-setup/deploy/Caddyfile` nanti akan kita sesuaikan dengan domain aslimu di Langkah 6a

```bash
# Jalankan script setup (sebagai root)
cd ~/undangan-setup/deploy
sudo bash setup-vps.sh
```

Script ini otomatis:
- ✅ Update sistem Ubuntu
- ✅ Buat swap 1 GB
- ✅ Konfigurasi UFW (firewall port 22, 80, 443)
- ✅ Install Caddy via repository resmi
- ✅ Download PocketBase
- ✅ Buat user `undangan` (non-root, lebih aman)
- ✅ Aktifkan service PocketBase & Caddy

---

### LANGKAH 6 — Setup PocketBase

#### 6a. Edit Caddyfile dengan domain asli

```bash
# Di VPS:
nano /etc/caddy/Caddyfile
```

Ganti semua `domainku.my.id` dengan domain aslimu. Contoh:
```
domainku.my.id -> namamu.my.id
andi-sari.domainku.my.id -> andi-sari.namamu.my.id
(dst...)
```

Setelah edit:
```bash
caddy validate --config /etc/caddy/Caddyfile   # pastikan tidak ada error
systemctl reload caddy
```

#### 6b. Buat akun admin PocketBase

```bash
# Di VPS (PocketBase v0.23+ / v0.37+):
sudo -u undangan /home/undangan/pocketbase/pocketbase superuser upsert \
    admin@email.com GANTI_PASSWORD_KUAT
```

> [!IMPORTANT]
> Simpan email dan password admin ini dengan aman. Kamu butuhnya untuk login ke panel admin PocketBase.

#### 6c. Jalankan migrasi skema database

```bash
# Salin file migrasi ke VPS (dari laptop):
scp -r pb_migrations/ root@103.x.x.x:/home/undangan/pocketbase/

# Di VPS:
sudo chown -R undangan:undangan /home/undangan/pocketbase/pb_migrations/
sudo -u undangan /home/undangan/pocketbase/pocketbase migrate up
```

Migrasi ini akan membuat 3 koleksi (invitations, events, rsvps) + data seed 3 klien.

#### 6d. Verifikasi data di Admin UI

Buka browser → `https://admin.namamu.my.id/_/`  
Login → cek koleksi **invitations** → harus ada 3 record (andi-sari, rina-budi, aqiqah-zahra)

---

### LANGKAH 7 — Deploy Frontend (Vue)

Di **laptop/komputer lokal** (bukan VPS):

#### 7a. Konfigurasi .env

```bash
# Salin template
cp .env.example .env

# Edit dengan domain aslimu
nano .env
```

Isi `.env`:
```
VITE_MAIN_DOMAIN=namamu.my.id
VITE_WA_NUMBER=6281234567890
```

#### 7b. Edit deploy.sh

```bash
nano deploy/deploy.sh
```

Ubah variabel di bagian atas:
```bash
VPS_USER="root"              # user SSH kamu
VPS_IP="103.x.x.x"          # IP VPS asli
DOMAIN="namamu.my.id"        # domain aslimu
```

#### 7c. Jalankan deploy

```bash
# Install dependency dulu (hanya pertama kali)
npm install

# Deploy (di Windows jalankan lewat WSL atau Git Bash yang memiliki rsync)
bash deploy/deploy.sh
```

> [!TIP]
> Jika kamu memakai PowerShell Windows dan belum punya `rsync`, bisa deploy manual dengan 3 perintah:
> `npm run build`, lalu `scp -r dist/* root@103.x.x.x:/var/www/undangan/`, lalu di VPS jalankan `caddy validate --config /etc/caddy/Caddyfile && systemctl reload caddy`.

Script ini akan:
1. Build Vue → `dist/`
2. Upload `dist/` ke `/var/www/undangan/` di VPS via rsync
3. Validasi Caddyfile
4. Reload Caddy

#### 7d. Cek di browser

- **Landing page:** `https://namamu.my.id`
- **Undangan nikah:** `https://andi-sari.namamu.my.id`
- **Undangan nikah 2:** `https://rina-budi.namamu.my.id`
- **Undangan aqiqah:** `https://aqiqah-zahra.namamu.my.id`
- **Admin PocketBase:** `https://admin.namamu.my.id/_/`

---

### LANGKAH 8 — Menambah Klien Baru

Setiap kali ada klien baru, lakukan **3 langkah** ini:

#### Langkah A: Tambah record di PocketBase

Buka `https://admin.namamu.my.id/_/` → Collections → invitations → klik **New record**

Isi data:
- `slug`: misalnya `budi-ani` (hanya huruf kecil, angka, dan tanda hubung)
- `type`: pilih `nikah` / `ulang_tahun` / `aqiqah`
- `aktif`: centang ✓
- Isi field lainnya sesuai data klien

Lalu tambah rangkaian acara di koleksi **events** (relasi ke invitation yang baru).

#### Langkah B: Tambah blok subdomain di Caddyfile

```bash
# Di VPS:
nano /etc/caddy/Caddyfile
```

Tambahkan baris berikut (sebelum baris `admin.namamu.my.id`):

```caddy
budi-ani.namamu.my.id {
    import aplikasi
}
```

Lalu:
```bash
caddy validate --config /etc/caddy/Caddyfile
systemctl reload caddy
```

#### Langkah C: Tambah record DNS di Cloudflare

Di dashboard Cloudflare → DNS → tambah:

| Tipe | Nama | Konten | Proxy |
|------|------|--------|-------|
| A | `budi-ani` | `103.x.x.x` | ☁️ Proxied |

Tunggu beberapa menit → test di browser: `https://budi-ani.namamu.my.id`

> [!NOTE]
> **Tidak perlu build ulang Vue!** Aplikasi sudah bisa membaca slug dari subdomain secara otomatis.

---

### DEV LOKAL — Tes di Laptop

```bash
# Terminal 1: jalankan PocketBase
cd /path/ke/pocketbase/
./pocketbase serve

# Terminal 2: jalankan Vue dev server
npm install
npm run dev
```

Buka browser:
- **Landing page:** `http://localhost:5173`
- **Undangan andi-sari:** `http://localhost:5173/?slug=andi-sari`
- **Undangan dengan nama tamu:** `http://localhost:5173/?slug=andi-sari&to=Budi+Santoso`
- **Aqiqah:** `http://localhost:5173/?slug=aqiqah-zahra`

---

## 🔧 Troubleshooting

### Subdomain tidak bisa dibuka

```bash
# 1. Cek apakah DNS sudah propagasi
nslookup andi-sari.namamu.my.id

# 2. Cek apakah Caddy mendengarkan
systemctl status caddy

# 3. Lihat log Caddy
journalctl -u caddy -n 50 --no-pager

# 4. Cek Caddyfile valid
caddy validate --config /etc/caddy/Caddyfile
```

### HTTPS gagal / sertifikat SSL error

```bash
# Lihat log Caddy untuk error ACME/Let's Encrypt
journalctl -u caddy -n 100 | grep -i "acme\|certificate\|tls"
```

Penyebab umum:
- **Port 80/443 diblokir** → cek UFW: `ufw status`
- **DNS belum propagasi** → tunggu lebih lama atau gunakan `nslookup`
- **Mode Cloudflare Flexible** → ganti ke **Full** di SSL/TLS settings

### Redirect loop (ERR_TOO_MANY_REDIRECTS)

Ini hampir selalu karena mode SSL Cloudflare salah. Ikuti [Langkah 4b](#4b-pengaturan-ssltls-cloudflare-wajib--hindari-redirect-loop) di atas.

### Caddy tidak mau reload

```bash
# Cek error di konfigurasi
caddy validate --config /etc/caddy/Caddyfile

# Restart paksa (jika reload gagal)
systemctl restart caddy
```

### PocketBase crash / tidak bisa diakses

```bash
# Lihat log PocketBase
journalctl -u pocketbase -n 50 --no-pager

# Cek status
systemctl status pocketbase

# Restart PocketBase
systemctl restart pocketbase

# Cek apakah port 8090 didengarkan
ss -tlnp | grep 8090
```

### Undangan tidak muncul / "tidak ditemukan"

1. Pastikan field `aktif` di record invitation sudah dicentang **true**
2. Pastikan `slug` di PocketBase sama persis dengan yang ada di URL/subdomain
3. Cek log browser (F12 → Console) untuk error API

### Cara baca log lengkap

```bash
# Log Caddy (web server)
journalctl -u caddy -f

# Log PocketBase (backend)
journalctl -u pocketbase -f

# -f = follow (real-time), tekan Ctrl+C untuk keluar
# -n 100 = tampilkan 100 baris terakhir
```

---

## 📸 Daftar Screenshot untuk Laporan

Ambil screenshot berikut sebagai bukti untuk laporan ke dosen:

1. **Dashboard DNS Cloudflare** — tampilkan semua record A yang sudah ditambah
2. **Pengaturan SSL/TLS Cloudflare** — tampilkan mode "Full" yang dipilih
3. **Output `caddy validate`** — hasil validasi konfigurasi (tidak ada error)
4. **Terminal: `systemctl status caddy`** — status active (running)
5. **Terminal: `systemctl status pocketbase`** — status active (running)
6. **Landing page** — `https://namamu.my.id` terbuka di browser
7. **Undangan Andi & Sari** — `https://andi-sari.namamu.my.id` dengan halaman cover
8. **Undangan setelah dibuka** — tampilan countdown + detail acara
9. **Undangan Aqiqah** — `https://aqiqah-zahra.namamu.my.id` dengan tema berbeda
10. **Admin PocketBase** — `https://admin.namamu.my.id/_/` menampilkan koleksi
11. **Tampilan mobile** — salah satu halaman undangan di HP (screenshot dari HP)
12. **HTTPS aktif** — gembok/kunci hijau di address bar browser

---

## ⚙️ Variabel Lingkungan

| Variabel | Nilai Default | Keterangan |
|----------|--------------|-----------|
| `VITE_MAIN_DOMAIN` | `domainku.my.id` | Domain utama (tanpa https://) |
| `VITE_WA_NUMBER` | `628123456789` | Nomor WA untuk landing page |

> [!CAUTION]
> Jangan pernah commit file `.env` ke Git. File `.env.example` sudah disediakan sebagai template.

---

## 🏗️ Arsitektur Sistem

```
Browser Klien
     │
     ▼ (HTTPS)
Cloudflare CDN ──► proteksi DDoS, cache, DNS
     │
     ▼ (HTTPS → HTTP internal)
VPS Ubuntu 22.04
  ├── Caddy :443/:80
  │     ├── *.my.id → /var/www/undangan/ (Vue SPA)
  │     ├── /api/*  → 127.0.0.1:8090 (PocketBase)
  │     └── admin.* → 127.0.0.1:8090 (Admin UI)
  │
  └── PocketBase :8090 (127.0.0.1 only)
        └── pb_data/ (SQLite database)
```

**Mengapa satu PocketBase untuk semua klien?**  
VPS kecil (1 GB RAM) tidak mampu menjalankan banyak proses. Satu PocketBase bisa melayani ratusan undangan sekaligus karena SQLite sangat ringan. Pemisahan data dilakukan lewat field `slug` di database.
