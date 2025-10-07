import sqlite3 from 'sqlite3';
import fs from 'fs';
import path from 'path';

const dbFile = process.env.DATABASE_FILE || './data/toybox.db';
const dir = path.dirname(dbFile);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const db = new sqlite3.Database(dbFile);
db.serialize(()=>{
  db.run("CREATE TABLE IF NOT EXISTS shares (id INTEGER PRIMARY KEY, tool TEXT, platform TEXT, at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)");
  db.run("CREATE TABLE IF NOT EXISTS exports (id INTEGER PRIMARY KEY, filename TEXT, at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)");
  console.log("Database initialized at", dbFile);
  db.close();
});