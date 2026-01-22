const express = require("express");
const path = require("path");
const { initSchema, listNotes, addNote } = require("./db");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.get("/api/notes", async (req, res) => {
  try {
    const notes = await listNotes();
    res.json({ ok: true, notes });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e?.message || e) });
  }
});

app.post("/api/notes", async (req, res) => {
  try {
    const message = String(req.body?.message || "").trim();
    if (!message) return res.status(400).json({ ok: false, error: "message is required" });

    const { id } = await addNote(message);
    res.json({ ok: true, id });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e?.message || e) });
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = Number(process.env.PORT || "3000");
const HOST = process.env.HOST || "0.0.0.0";

(async () => {
  try {
    await initSchema();
    app.listen(PORT, HOST, () => {
      console.log(`Notes demo running on http://${HOST}:${PORT}`);
      console.log(`DB: ${process.env.DB_HOST}:${process.env.DB_PORT} / ${process.env.DB_NAME}`);
    });
  } catch (e) {
    console.error("Startup failed:", e);
    process.exit(1);
  }
})();
