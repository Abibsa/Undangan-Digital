#!/bin/bash
# ═══════════════════════════════════════════════════════
# deploy.sh — Build & deploy frontend Vue ke VPS
# Jalankan dari root folder proyek: bash deploy/deploy.sh
# ═══════════════════════════════════════════════════════

set -euo pipefail

# ── KONFIGURASI — SESUAIKAN ──
VPS_ALIAS="vps-undangan"           # rekomendasi: pakai alias dari ~/.ssh/config (kosongkan jika pakai VPS_USER & VPS_IP)
VPS_USER="root"                    # dipakai jika VPS_ALIAS dikosongkan
VPS_IP="YOUR_VPS_IP"               # ganti dengan IP VPS jika tidak memakai VPS_ALIAS
WEB_DIR="/var/www/undangan"        # harus sama dengan Caddyfile
SSH_KEY=""                         # opsional: path ke SSH key, misal ~/.ssh/id_ed25519_vps
DOMAIN="undangandigital-cloudcomputing.my.id" # domain utama kamu

# ── Warna ──
GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; NC='\033[0m'
info()  { echo -e "${GREEN}[INFO]${NC} $*"; }
warn()  { echo -e "${YELLOW}[WARN]${NC} $*"; }
error() { echo -e "${RED}[ERROR]${NC} $*"; exit 1; }

# ── Cek dependency & target SSH ──
command -v npm    &>/dev/null || error "npm tidak ditemukan. Install Node.js dulu."
command -v rsync  &>/dev/null || error "rsync tidak ditemukan."

if [[ -n "$VPS_ALIAS" ]]; then
    SSH_TARGET="$VPS_ALIAS"
else
    [[ "$VPS_IP" == "YOUR_VPS_IP" ]] && error "Set VPS_ALIAS atau VPS_IP di deploy.sh terlebih dahulu!"
    SSH_TARGET="${VPS_USER}@${VPS_IP}"
fi

# ── SSH command builder ──
SSH_CMD="ssh"
RSYNC_RSH="ssh"
if [[ -n "$SSH_KEY" ]]; then
    SSH_CMD="ssh -i $SSH_KEY"
    RSYNC_RSH="ssh -i $SSH_KEY"
fi

# ── Root folder proyek ──
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"

info "=== DEPLOY UNDANGAN DIGITAL ke ${SSH_TARGET} ==="
echo ""

# ── 1. Build Vue ──
info "1. Build Vue.js (npm run build)..."
cd "$PROJECT_DIR"

# Pastikan .env ada
if [[ ! -f ".env" ]]; then
    warn ".env tidak ditemukan. Menyalin dari .env.example..."
    cp .env.example .env
    warn "Edit .env dan isi VITE_MAIN_DOMAIN=$DOMAIN"
fi

npm run build
info "Build selesai. Output di dist/"

# Cek ukuran build
BUILD_SIZE=$(du -sh dist/ | cut -f1)
info "Ukuran build: ${BUILD_SIZE}"

# ── 2. Kirim ke VPS via rsync ──
info "2. Upload ke VPS (rsync)..."
rsync -avz \
    --delete \
    --progress \
    -e "$RSYNC_RSH" \
    "${PROJECT_DIR}/dist/" \
    "${SSH_TARGET}:${WEB_DIR}/"

info "Upload selesai ✓"

# ── 3. Validasi Caddyfile di VPS ──
info "3. Validasi Caddyfile di VPS..."
$SSH_CMD "${SSH_TARGET}" "caddy validate --config /etc/caddy/Caddyfile" \
    && info "Caddyfile valid ✓" \
    || error "Caddyfile tidak valid! Cek konfigurasi."

# ── 4. Reload Caddy ──
info "4. Reload Caddy..."
$SSH_CMD "${SSH_TARGET}" "systemctl reload caddy"
info "Caddy direload ✓"

# ── 5. Cek status service ──
info "5. Cek status service..."
$SSH_CMD "${SSH_TARGET}" "systemctl is-active caddy && systemctl is-active pocketbase" \
    && info "Semua service berjalan ✓" \
    || warn "Ada service yang bermasalah. Cek dengan: journalctl -u caddy -n 30"

echo ""
echo -e "${GREEN}═══════════════════════════════════════════════${NC}"
echo -e "${GREEN}  Deploy berhasil!${NC}"
echo -e "${GREEN}═══════════════════════════════════════════════${NC}"
echo ""
echo "Buka di browser:"
echo "  Landing page  : https://${DOMAIN}"
echo "  Contoh nikah  : https://andi-sari.${DOMAIN}"
echo "  Contoh nikah2 : https://rina-budi.${DOMAIN}"
echo "  Contoh aqiqah : https://aqiqah-zahra.${DOMAIN}"
echo "  Admin PB      : https://admin.${DOMAIN}/_/"
echo ""

