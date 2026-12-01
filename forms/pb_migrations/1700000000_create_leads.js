/// <reference path="../pb_data/types.d.ts" />

// Creates the `leads` collection the site posts to.
//
// Create is public (a form has to be able to write); everything else is admin-only, so a
// visitor cannot read, enumerate or modify anyone's enquiry.
//
// `id`, `created` and `updated` are system fields and must be declared here: passing a
// `fields` array replaces the defaults rather than extending them, and without `created`
// every insert fails.

migrate(
  (app) => {
    const collection = new Collection({
      type: "base",
      name: "leads",
      listRule: null,
      viewRule: null,
      createRule: "",
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: "created", type: "autodate", onCreate: true, onUpdate: false },
        { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
        { name: "form", type: "text", required: true, max: 120 },
        { name: "site", type: "text", required: true, max: 40 },
        { name: "page", type: "text", max: 500 },
        { name: "name", type: "text", max: 200 },
        { name: "email", type: "email", required: true },
        { name: "consent", type: "bool" },
        { name: "data", type: "json", maxSize: 20000 },
      ],
    });

    app.save(collection);
  },
  (app) => {
    const collection = app.findCollectionByNameOrId("leads");
    app.delete(collection);
  },
);
