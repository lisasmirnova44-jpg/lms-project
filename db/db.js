const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// 👉 ВАЖНО: теперь база ПРИВЯЗАНА К ФАЙЛУ
const dbPath = path.join(__dirname, "lms.sqlite");

const db = new sqlite3.Database(dbPath);

// =====================
// CREATE TABLES
// =====================

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS lessons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      courseId INTEGER,
      title TEXT,
      content TEXT
    )
  `);
});

module.exports = db;