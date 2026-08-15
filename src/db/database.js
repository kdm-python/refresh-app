const Database = require("better-sqlite3");

const db = new Database("data/users.db");

db.prepare(
  `
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT
  )
`,
).run();

db.prepare(
  `
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    authorId INTEGER,
    FOREIGN KEY (authorId) REFERENCES users(id)
  )
`,
).run();

module.exports = db;
