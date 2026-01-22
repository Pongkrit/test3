const mysql = require("mysql2/promise");

function required(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env ${name}. RunParn should inject DB_* env vars.`);
  return v;
}

function getConfig() {
  return {
    host: required("DB_HOST"),
    port: Number(required("DB_PORT")),
    user: required("DB_USER"),
    password: required("DB_PASS"),
    database: required("DB_NAME"),
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
  };
}

let pool;

async function getPool() {
  if (!pool) pool = mysql.createPool(getConfig());
  return pool;
}

async function initSchema() {
  const p = await getPool();
  await p.query(`
    CREATE TABLE IF NOT EXISTS notes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      message VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

async function listNotes() {
  const p = await getPool();
  const [rows] = await p.query(
    "SELECT id, message, created_at FROM notes ORDER BY id DESC LIMIT 50"
  );
  return rows;
}

async function addNote(message) {
  const p = await getPool();
  const [r] = await p.execute(
    "INSERT INTO notes (message) VALUES (?)",
    [message]
  );
  return { id: r.insertId };
}

module.exports = { initSchema, listNotes, addNote };
