// pb_migrations/1700000003_create_rsvps.js
// Koleksi: rsvps (konfirmasi kehadiran + buku tamu)

migrate((app) => {
  const invitationsCol = app.findCollectionByNameOrId("invitations");

  const rsvps = new Collection({
    name: "rsvps",
    type: "base",
    fields: [
      {
        name: "invitation",
        type: "relation",
        required: true,
        collectionId: invitationsCol.id,
        cascadeDelete: true,
        maxSelect: 1,
        minSelect: 1
      },
      {
        name: "nama_tamu",
        type: "text",
        required: true,
        min: 1,
        max: 100
      },
      {
        name: "status",
        type: "select",
        required: true,
        maxSelect: 1,
        values: ["hadir", "tidak_hadir"]
      },
      {
        name: "jumlah_tamu",
        type: "number",
        required: false,
        hidden: true, // disembunyikan dari API publik; hanya admin yang bisa lihat jumlah tamu
        min: 0,
        max: 20
      },
      {
        name: "ucapan",
        type: "text",
        required: false,
        max: 1000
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
    // Publik bisa baca buku tamu & submit RSVP untuk undangan yang aktif
    listRule:   "invitation.aktif = true",
    viewRule:   "invitation.aktif = true",
    createRule: "invitation.aktif = true",
    updateRule: null,  // hanya admin
    deleteRule: null
  });

  return app.save(rsvps);

}, (app) => {
  const col = app.findCollectionByNameOrId("rsvps");
  return app.delete(col);
});
