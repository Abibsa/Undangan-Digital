// pb_migrations/1700000004_seed_data.js
// Seed: 3 undangan contoh (andi-sari, rina-budi, aqiqah-zahra)
// + rangkaian acara masing-masing

migrate((app) => {
  const invCol = app.findCollectionByNameOrId("invitations");
  const evCol  = app.findCollectionByNameOrId("events");

  function addInvitation(data) {
    const rec = new Record(invCol);
    for (const [k, v] of Object.entries(data)) {
      if (v !== null && v !== undefined) rec.set(k, v);
    }
    app.save(rec);
    return rec;
  }

  function addEvent(data) {
    const rec = new Record(evCol);
    for (const [k, v] of Object.entries(data)) {
      if (v !== null && v !== undefined) rec.set(k, v);
    }
    app.save(rec);
    return rec;
  }

  // ─── 1. andi-sari (Pernikahan) ───
  const andiSari = addInvitation({
    slug:          "andi-sari",
    type:          "nikah",
    title:         "Pernikahan Andi & Sari",
    nama_utama_1:  "Andi Pratama",
    nama_utama_2:  "Sari Dewi",
    tanggal_acara: "2027-02-15 09:00:00.000Z",
    lokasi_nama:   "Gedung Graha Swara",
    lokasi_alamat: "Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta 10210",
    maps_url:      "https://maps.google.com/?q=Gedung+Graha+Swara+Jakarta",
    wa_number:     "628123456789",
    sambutan:      "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya. — QS. Ar-Rum: 21",
    aktif:         true
  });

  addEvent({
    invitation: andiSari.id,
    judul:      "Akad Nikah",
    waktu:      "2027-02-15 09:00:00.000Z",
    keterangan: "Pembacaan ijab qabul dan penandatanganan dokumen pernikahan"
  });
  addEvent({
    invitation: andiSari.id,
    judul:      "Resepsi Pernikahan",
    waktu:      "2027-02-15 11:00:00.000Z",
    keterangan: "Makan siang bersama dan ramah tamah"
  });
  addEvent({
    invitation: andiSari.id,
    judul:      "Hiburan & Doorprize",
    waktu:      "2027-02-15 13:00:00.000Z",
    keterangan: "Penampilan musik dan games seru bersama tamu undangan"
  });

  // ─── 2. rina-budi (Pernikahan) ───
  const rinaBudi = addInvitation({
    slug:          "rina-budi",
    type:          "nikah",
    title:         "Pernikahan Rina & Budi",
    nama_utama_1:  "Rina Anggraini",
    nama_utama_2:  "Budi Santoso",
    tanggal_acara: "2027-03-08 10:00:00.000Z",
    lokasi_nama:   "Villa Bukit Mawar",
    lokasi_alamat: "Jl. Raya Puncak KM 85, Cisarua, Bogor, Jawa Barat",
    maps_url:      "https://maps.google.com/?q=Villa+Bukit+Mawar+Puncak",
    wa_number:     "628987654321",
    sambutan:      "Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan baik dari apa yang ditumbuhkan oleh bumi dan dari diri mereka maupun dari apa yang tidak mereka ketahui. — QS. Ya-Sin: 36",
    aktif:         true
  });

  addEvent({
    invitation: rinaBudi.id,
    judul:      "Penjemputan Pengantin",
    waktu:      "2027-03-08 09:00:00.000Z",
    keterangan: "Prosesi penjemputan pengantin wanita oleh keluarga pengantin pria"
  });
  addEvent({
    invitation: rinaBudi.id,
    judul:      "Akad Nikah",
    waktu:      "2027-03-08 10:00:00.000Z",
    keterangan: "Pembacaan ijab qabul di aula utama Villa Bukit Mawar"
  });
  addEvent({
    invitation: rinaBudi.id,
    judul:      "Resepsi & Makan Bersama",
    waktu:      "2027-03-08 12:00:00.000Z",
    keterangan: "Hidangan prasmanan dan sesi foto bersama pengantin"
  });

  // ─── 3. aqiqah-zahra (Aqiqah) ───
  const aqiqahZahra = addInvitation({
    slug:          "aqiqah-zahra",
    type:          "aqiqah",
    title:         "Aqiqah Zahra Al-Fatimah",
    nama_utama_1:  "Zahra Al-Fatimah",
    nama_utama_2:  "",
    tanggal_acara: "2027-04-20 09:00:00.000Z",
    lokasi_nama:   "Rumah Keluarga H. Ahmad",
    lokasi_alamat: "Jl. Mawar Merah No. 45, Tangerang Selatan, Banten",
    maps_url:      "https://maps.google.com/?q=Jl+Mawar+Merah+45+Tangerang+Selatan",
    wa_number:     "628111222333",
    sambutan:      "Alhamdulillah, puji syukur ke hadirat Allah SWT atas kelahiran putri kami. Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan si kecil Zahra Al-Fatimah dalam acara Aqiqah yang kami selenggarakan.",
    aktif:         true
  });

  addEvent({
    invitation: aqiqahZahra.id,
    judul:      "Pembacaan Al-Qur'an",
    waktu:      "2027-04-20 09:00:00.000Z",
    keterangan: "Pembacaan ayat-ayat suci Al-Qur'an dan sholawat nabi"
  });
  addEvent({
    invitation: aqiqahZahra.id,
    judul:      "Prosesi Aqiqah",
    waktu:      "2027-04-20 09:30:00.000Z",
    keterangan: "Doa bersama, pemberian nama, dan pemotongan rambut bayi"
  });
  addEvent({
    invitation: aqiqahZahra.id,
    judul:      "Makan Bersama",
    waktu:      "2027-04-20 11:00:00.000Z",
    keterangan: "Menikmati hidangan aqiqah bersama keluarga dan kerabat"
  });

}, (app) => {
  for (const slug of ["andi-sari", "rina-budi", "aqiqah-zahra"]) {
    try {
      const records = app.findRecordsByFilter("invitations", `slug="${slug}"`);
      records.forEach(r => app.delete(r));
    } catch (_) {}
  }
});
