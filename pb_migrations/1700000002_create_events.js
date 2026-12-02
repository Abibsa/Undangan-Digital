// pb_migrations/1700000002_create_events.js
// Koleksi: events (rangkaian acara)

migrate((app) => {
  const invitationsCol = app.findCollectionByNameOrId("invitations");

  const events = new Collection({
    name: "events",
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
        name: "judul",
        type: "text",
        required: true,
        max: 200
      },
      {
        name: "waktu",
        type: "date",
        required: true
      },
      {
        name: "keterangan",
        type: "text",
        required: false,
        max: 500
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
    // Publik bisa baca acara yang relasinya ke undangan aktif
    listRule: "invitation.aktif = true",
    viewRule: "invitation.aktif = true",
    createRule: null,
    updateRule: null,
    deleteRule: null
  });

  return app.save(events);

}, (app) => {
  const col = app.findCollectionByNameOrId("events");
  return app.delete(col);
});
