// pb_migrations/1700000005_seed_extra.js
// Tambahan seed:
// 1. Klien contoh ke-4 bertema ulang_tahun (ultah-ayla) + 3 rangkaian acara
// 2. Ucapan buku tamu (rsvps) contoh untuk keempat undangan agar langsung tampil

migrate((app) => {
  const invCol  = app.findCollectionByNameOrId("invitations");
  const evCol   = app.findCollectionByNameOrId("events");
  const rsvpCol = app.findCollectionByNameOrId("rsvps");

  function addRecord(col, data) {
    const rec = new Record(col);
    for (const [k, v] of Object.entries(data)) {
      if (v !== null && v !== undefined) rec.set(k, v);
    }
    app.save(rec);
    return rec;
  }

  function findBySlug(slug) {
    try {
      const list = app.findRecordsByFilter("invitations", `slug="${slug}"`);
      return list?.[0] ?? null;
    } catch (_) {
      return null;
    }
  }

  // ─── 4. ultah-ayla (Ulang Tahun) ───
  let ultahAyla = findBySlug("ultah-ayla");
  if (!ultahAyla) {
    ultahAyla = addRecord(invCol, {
      slug:          "ultah-ayla",
      type:          "ulang_tahun",
      title:         "Ulang Tahun Ayla Kirana ke-7",
      nama_utama_1:  "Ayla Kirana",
      nama_utama_2:  "",
      tanggal_acara: "2027-05-10 08:00:00.000Z",
      lokasi_nama:   "Taman Bermain Pelangi",
      lokasi_alamat: "Jl. Kemang Raya No. 28, Jakarta Selatan, DKI Jakarta",
      maps_url:      "https://maps.google.com/?q=Kemang+Raya+Jakarta+Selatan",
      wa_number:     "628123456789",
      sambutan:      "Yeay! Ayla genap berusia 7 tahun! Yuk datang dan rayakan hari penuh tawa, kue ulang tahun, sulap seru, dan permainan bersama teman-teman!",
      aktif:         true
    });

    addRecord(evCol, {
      invitation: ultahAyla.id,
      judul:      "Welcome & Foto Bareng",
      waktu:      "2027-05-10 08:00:00.000Z",
      keterangan: "Registrasi tamu cilik, pembagian topi pesta, dan foto di photobooth"
    });
    addRecord(evCol, {
      invitation: ultahAyla.id,
      judul:      "Sulap & Games Seru",
      waktu:      "2027-05-10 09:00:00.000Z",
      keterangan: "Pertunjukan sulap interaktif dan lomba berhadiah"
    });
    addRecord(evCol, {
      invitation: ultahAyla.id,
      judul:      "Tiup Lilin & Potong Kue",
      waktu:      "2027-05-10 10:00:00.000Z",
      keterangan: "Nyanyi bersama, tiup lilin ke-7, makan siang, dan pembagian goodie bag"
    });
  }

  // ─── Ucapan Buku Tamu (rsvps) contoh ───
  const sampleWishes = [
    {
      slug: "andi-sari",
      items: [
        { nama_tamu: "Budi Santoso", status: "hadir", jumlah_tamu: 2, ucapan: "Selamat menempuh hidup baru Andi & Sari! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah." },
        { nama_tamu: "Dewi Lestari", status: "hadir", jumlah_tamu: 1, ucapan: "Turut berbahagia untuk kalian berdua! Lancar sampai hari H ya." },
        { nama_tamu: "Rizky Pratama", status: "tidak_hadir", jumlah_tamu: 0, ucapan: "Maaf belum bisa hadir karena sedang dinas luar kota. Doa terbaik selalu untuk Andi & Sari!" }
      ]
    },
    {
      slug: "rina-budi",
      items: [
        { nama_tamu: "Sinta Maharani", status: "hadir", jumlah_tamu: 2, ucapan: "Bahagia selalu Rina & Budi! Sampai ketemu di Villa Bukit Mawar." },
        { nama_tamu: "Fajar Nugroho", status: "hadir", jumlah_tamu: 1, ucapan: "Selamat ya Mas Budi dan Mbak Rina, semoga langgeng dunia akhirat." }
      ]
    },
    {
      slug: "aqiqah-zahra",
      items: [
        { nama_tamu: "Ustadz Hendra", status: "hadir", jumlah_tamu: 2, ucapan: "Barakallah untuk kelahiran Zahra Al-Fatimah. Semoga tumbuh menjadi anak sholehah dan penyejuk hati orang tua." },
        { nama_tamu: "Keluarga Ibu Rahma", status: "hadir", jumlah_tamu: 3, ucapan: "Alhamdulillah, selamat untuk dek Zahra! Sehat selalu dan penuh berkah." }
      ]
    },
    {
      slug: "ultah-ayla",
      items: [
        { nama_tamu: "Kania & Mama", status: "hadir", jumlah_tamu: 2, ucapan: "Happy 7th Birthday Ayla! Kania udah nggak sabar mau lihat pertunjukan sulapnya!" },
        { nama_tamu: "Tante Nadia", status: "hadir", jumlah_tamu: 1, ucapan: "Selamat ulang tahun ke-7 Ayla sayang, semoga makin pintar dan ceria selalu!" }
      ]
    }
  ];

  for (const group of sampleWishes) {
    const inv = findBySlug(group.slug);
    if (!inv) continue;
    for (const item of group.items) {
      addRecord(rsvpCol, {
        invitation:  inv.id,
        nama_tamu:   item.nama_tamu,
        status:      item.status,
        jumlah_tamu: item.jumlah_tamu,
        ucapan:      item.ucapan
      });
    }
  }

}, (app) => {
  try {
    const records = app.findRecordsByFilter("invitations", 'slug="ultah-ayla"');
    records.forEach(r => app.delete(r));
  } catch (_) {}
});

