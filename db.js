const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

let db = null;

async function init() {
  const SQL = await initSqlJs();
  const dbPath = path.join(__dirname, 'recipes.db');

  if (fs.existsSync(dbPath)) {
    const buffer = fs.readFileSync(dbPath);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
    db.run(`
      CREATE TABLE moods (
        id INTEGER PRIMARY KEY,
        name TEXT UNIQUE NOT NULL
      )
    `);
    db.run(`
      CREATE TABLE recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        mood_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        ingredients TEXT NOT NULL,
        instructions TEXT NOT NULL,
        FOREIGN KEY (mood_id) REFERENCES moods(id)
      )
    `);
  }
  return db;
}

function save() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(path.join(__dirname, 'recipes.db'), buffer);
  }
}

// Wrapper to mimic better-sqlite3 API
function getDb() {
  return {
    prepare(sql) {
      const stmt = db.prepare(sql);
      return {
        all(...params) {
          stmt.bind(params);
          const rows = [];
          while (stmt.step()) rows.push(stmt.getAsObject());
          stmt.free();
          return rows;
        },
        get(...params) {
          stmt.bind(params);
          const row = stmt.step() ? stmt.getAsObject() : null;
          stmt.free();
          return row;
        },
        run(...params) {
          stmt.bind(params || []);
          stmt.step();
          stmt.reset();
        },
      };
    },
    exec(sql) {
      db.run(sql);
    },
    run(sql, ...params) {
      const stmt = db.prepare(sql);
      stmt.bind(params || []);
      stmt.step();
      stmt.free();
    },
    transaction(fn) {
      db.run('BEGIN TRANSACTION');
      try {
        fn();
        db.run('COMMIT');
      } catch (e) {
        db.run('ROLLBACK');
        throw e;
      }
    },
    _raw: db,
  };
}

module.exports = { init, getDb, save };
