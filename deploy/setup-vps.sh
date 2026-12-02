#!/bin/bash
# ═══════════════════════════════════════════════════════
# setup-vps.sh — Setup awal VPS Ubuntu 22.04/24.04
# Jalankan sebagai root: sudo bash setup-vps.sh
# ═══════════════════════════════════════════════════════

set -euo pipefail

# ── Warna output ──
RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; NC='\033[0m'
info()    { echo -e "${GREEN}[INFO]${NC} $*"; }
warning() { echo -e "${YELLOW}[WARN]${NC} $*"; }
error()   { echo -e "${RED}[ERROR]${NC} $*"; exit 1; }

# ── Variabel — SESUAIKAN SEBELUM MENJALANKAN ──
PB_VERSION="0.37.2"             # Cek versi terbaru: https://github.com/pocketbase/pocketbase/releases
APP_USER="undangan"
APP_DIR="/home/${APP_USER}/pocketbase"
WEB_DIR="/var/www/undangan"
SWAP_SIZE="1G"

info "=== SETUP VPS UNDANGAN DIGITAL ==="
echo ""

# ── 0. Pastikan dijalankan sebagai root ──
[[ $EUID -ne 0 ]] && error "Script harus dijalankan sebagai root (sudo bash setup-vps.sh)"

# ── 1. Update sistem ──
info "1. Update sistem..."
apt-get update -qq
apt-get upgrade -y -qq
apt-get install -y -qq curl wget unzip ufw htop

# ── 2. Buat swap 1 GB (penting untuk VPS RAM kecil) ──
info "2. Membuat swap ${SWAP_SIZE}..."
if ! swapon --show | grep -q /swapfile; then
    fallocate -l $SWAP_SIZE /swapfile
    chmod 600 /swapfile
    mkswap /swapfile
    swapon /swapfile
    # Supaya swap aktif setelah reboot
    echo '/swapfile none swap sw 0 0' >> /etc/fstab
    # Optimalkan swappiness untuk server
    sysctl vm.swappiness=10
    echo 'vm.swappiness=10' >> /etc/sysctl.conf
    info "Swap ${SWAP_SIZE} berhasil dibuat."
else
    warning "Swap sudah ada, dilewati."
fi

# ── 3. Konfigurasi UFW (firewall) ──
info "3. Mengaktifkan UFW firewall..."
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp comment 'SSH'
ufw allow 80/tcp comment 'HTTP'
ufw allow 443/tcp comment 'HTTPS'
ufw --force enable
info "UFW aktif. Port yang terbuka: 22, 80, 443"

# ── 4. Install Caddy via APT resmi ──
info "4. Menginstall Caddy..."
if ! command -v caddy &>/dev/null; then
    apt-get install -y -qq debian-keyring debian-archive-keyring apt-transport-https curl
    curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | \
        gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
    curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | \
        tee /etc/apt/sources.list.d/caddy-stable.list
    apt-get update -qq
    apt-get install -y -qq caddy
    info "Caddy terinstall: $(caddy version)"
else
    info "Caddy sudah ada: $(caddy version)"
fi

# ── 5. Buat user non-root untuk PocketBase ──
info "5. Membuat user '${APP_USER}'..."
if ! id "$APP_USER" &>/dev/null; then
    useradd --system --shell /bin/bash --home-dir "/home/${APP_USER}" --create-home "$APP_USER"
    info "User '${APP_USER}' dibuat."
else
    warning "User '${APP_USER}' sudah ada."
fi

# ── 6. Download & install PocketBase ──
info "6. Mendownload PocketBase v${PB_VERSION}..."
mkdir -p "$APP_DIR"
PB_ARCHIVE="pocketbase_${PB_VERSION}_linux_amd64.zip"
PB_URL="https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/${PB_ARCHIVE}"

if [[ ! -f "${APP_DIR}/pocketbase" ]]; then
    wget -q "$PB_URL" -O /tmp/pocketbase.zip
    unzip -q /tmp/pocketbase.zip -d "$APP_DIR"
    rm /tmp/pocketbase.zip
    chmod +x "${APP_DIR}/pocketbase"
    info "PocketBase v${PB_VERSION} terinstall di ${APP_DIR}"
else
    warning "PocketBase sudah ada di ${APP_DIR}, dilewati."
fi

# Buat folder yang dibutuhkan PocketBase
mkdir -p "${APP_DIR}/pb_data"
mkdir -p "${APP_DIR}/pb_migrations"
mkdir -p "${APP_DIR}/pb_hooks"
mkdir -p "${APP_DIR}/pb_public"

# Salin migrasi dari repo
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [[ -d "${SCRIPT_DIR}/../pb_migrations" ]]; then
    cp -r "${SCRIPT_DIR}/../pb_migrations/." "${APP_DIR}/pb_migrations/"
    info "File migrasi disalin ke ${APP_DIR}/pb_migrations/"
fi

# Set kepemilikan folder
chown -R "${APP_USER}:${APP_USER}" "/home/${APP_USER}"

# ── 7. Install systemd service PocketBase ──
info "7. Menginstall PocketBase sebagai systemd service..."
cp "${SCRIPT_DIR}/pocketbase.service" /etc/systemd/system/pocketbase.service
systemctl daemon-reload
systemctl enable pocketbase
systemctl start pocketbase
sleep 2

if systemctl is-active --quiet pocketbase; then
    info "PocketBase berjalan di 127.0.0.1:8090 ✓"
else
    warning "PocketBase belum berjalan. Cek log: journalctl -u pocketbase -n 30"
fi

# ── 8. Buat folder web dan konfigurasi Caddy ──
info "8. Membuat folder web ${WEB_DIR}..."
mkdir -p "$WEB_DIR"
chown -R caddy:caddy "$WEB_DIR"

info "9. Mengkonfigurasi Caddy..."
cp "${SCRIPT_DIR}/Caddyfile" /etc/caddy/Caddyfile
# Validasi dulu sebelum reload
caddy validate --config /etc/caddy/Caddyfile && \
    systemctl reload caddy && \
    info "Caddy dikonfigurasi dan direload ✓"

# ── Ringkasan ──
echo ""
echo -e "${GREEN}════════════════════════════════════════${NC}"
echo -e "${GREEN}  Setup VPS selesai!${NC}"
echo -e "${GREEN}════════════════════════════════════════${NC}"
echo ""
echo "Langkah selanjutnya:"
echo "  1. Edit /etc/caddy/Caddyfile — ganti 'domainku.my.id' dengan domain aslimu"
echo "  2. Buat akun superuser (admin) PocketBase:"
echo "     sudo -u ${APP_USER} ${APP_DIR}/pocketbase superuser upsert EMAIL_ADMIN PASSWORD_KUAT"
echo "  3. Jalankan migrasi:"
echo "     sudo -u ${APP_USER} ${APP_DIR}/pocketbase migrate up"
echo "  4. Deploy frontend:"
echo "     bash deploy.sh"
echo ""
echo "Cek status:"
echo "  systemctl status pocketbase"
echo "  systemctl status caddy"
echo "  journalctl -u pocketbase -f"
echo "  journalctl -u caddy -f"

