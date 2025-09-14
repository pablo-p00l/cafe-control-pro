const Database = require('better-sqlite3');
const path = require('path');
const dbFile = path.resolve(__dirname, '../../db.sqlite');
const db = new Database(dbFile);

// Crear tablas si no existen
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  fullName TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT CHECK(role IN ('admin','employee')) DEFAULT 'employee',
  shiftId INTEGER,
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS shifts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  startTime TEXT NOT NULL,
  endTime TEXT NOT NULL,
  toleranceMinutes INTEGER DEFAULT 5,
  extraPayFactor REAL DEFAULT 2.0
);

CREATE TABLE IF NOT EXISTS records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  date TEXT,
  checkIn TEXT,
  checkOut TEXT,
  baseMinutes INTEGER DEFAULT 480,
  extraMinutes INTEGER DEFAULT 0,
  earlyMinutes INTEGER DEFAULT 0,
  lateMinutes INTEGER DEFAULT 0,
  status TEXT DEFAULT 'open',
  FOREIGN KEY(userId) REFERENCES users(id)
);
`);

module.exports = db;