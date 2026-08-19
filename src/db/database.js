const path = require("path");
const Database = require("better-sqlite3");
const createSchema = require("./schema");

const DEFAULT_DB_PATH = path.resolve(__dirname, "../../data/users.db");

const createDatabase = (dbPath = DEFAULT_DB_PATH) => {
  const db = new Database(dbPath);
  createSchema(db);
  return db;
};

const db = createDatabase(DEFAULT_DB_PATH);
db.createDatabase = createDatabase;

module.exports = db;
module.exports.createDatabase = createDatabase;
