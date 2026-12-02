// pb_migrations/1700000001_create_invitations.js
// Migrasi: membuat koleksi invitations (PocketBase v0.23+ / v0.37+)
// Jalankan dengan: ./pocketbase migrate up

migrate((app) => {
  const invitations = new Collection({
    name: "invitations",
    type: "base",
    fields: [
      {
        name: "slug",
        type: "text",
        required: true,
        min: 2,
        max: 60,
        pattern: "^[a-z0-9-]+$"
      },
      {
        name: "type",
        type: "select",
        required: true,
        maxSelect: 1,
        values: ["nikah", "ulang_tahun", "aqiqah"]
      },
      {
        name: "title",
        type: "text",
        required: true,
        min: 1,
        max: 200
      },
      {
        name: "nama_utama_1",
        type: "text",
        required: true,
        min: 1,
        max: 100
      },
      {
        name: "nama_utama_2",
        type: "text",
        required: false,
        max: 100
      },
      {
        name: "tanggal_acara",
        type: "date",
        required: true
      },
      {
        name: "lokasi_nama",
        type: "text",
        required: true,
        max: 200
      },
      {
        name: "lokasi_alamat",
        type: "text",
        required: false,
        max: 500
      },
      {
        name: "maps_url",
        type: "url",
        required: false
      },
      {
        name: "wa_number",
        type: "text",
        required: false,
        max: 20
      },
      {
        name: "sambutan",
        type: "text",
        required: false,
        max: 1000
      },
      {
        name: "cover",
        type: "file",
        required: false,
        maxSelect: 1,
        maxSize: 5242880,
        mimeTypes: ["image/jpeg", "image/png", "image/webp"]
      },
      {
        name: "musik",
        type: "file",
        required: false,
        maxSelect: 1,
        maxSize: 10485760,
        mimeTypes: ["audio/mpeg", "audio/mp3", "audio/ogg"]
      },
      {
        name: "aktif",
        type: "bool",
        required: false
      },
      {
        name: "created",
        type: "autodate",
        onCreate: true,
        onUpdate: false
      },
      {
        name: "updated",
        type: "autodate",
        onCreate: true,
        onUpdate: true
      }
    ],
    indexes: ["CREATE UNIQUE INDEX idx_invitations_slug ON invitations (slug)"],
    // Rule: hanya tampilkan yang aktif untuk publik
    listRule:   "aktif = true",
    viewRule:   "aktif = true",
    createRule: null,  // hanya admin
    updateRule: null,
    deleteRule: null
  });

  return app.save(invitations);

}, (app) => {
  const col = app.findCollectionByNameOrId("invitations");
  return app.delete(col);
});
