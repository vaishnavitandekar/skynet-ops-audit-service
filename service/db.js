const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const dbPath = process.env.DB_URL || path.join(__dirname, "../data/events.db");

const fs = require("fs");
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new sqlite3.Database(dbPath);

db.serialize(() => {

  db.run(`
    CREATE TABLE IF NOT EXISTS events (
      eventId TEXT PRIMARY KEY,
      type TEXT,
      tenantId TEXT,
      severity TEXT,
      message TEXT,
      source TEXT,
      metadata TEXT,
      occurredAt TEXT,
      storedAt TEXT
    )
  `);

});

function insertEvent(event) {

  return new Promise((resolve, reject) => {

    const query = `
    INSERT INTO events 
    (eventId,type,tenantId,severity,message,source,metadata,occurredAt,storedAt)
    VALUES (?,?,?,?,?,?,?,?,?)
    `;

    db.run(
      query,
      [
        event.eventId,
        event.type,
        event.tenantId,
        event.severity,
        event.message,
        event.source,
        JSON.stringify(event.metadata || {}),
        event.occurredAt,
        event.storedAt
      ],
      function (err) {

        if (err) reject(err);
        else resolve();

      }
    );

  });

}

function getEvents(filters) {

  return new Promise((resolve, reject) => {

    let query = `SELECT * FROM events WHERE 1=1`;
    let params = [];

    if (filters.tenantId) {
      query += ` AND tenantId=?`;
      params.push(filters.tenantId);
    }

    if (filters.severity) {
      query += ` AND severity=?`;
      params.push(filters.severity);
    }

    if (filters.type) {
      query += ` AND type=?`;
      params.push(filters.type);
    }

    query += ` ORDER BY storedAt DESC LIMIT ? OFFSET ?`;

    params.push(filters.limit);
    params.push(filters.offset);

    db.all(query, params, (err, rows) => {

      if (err) reject(err);

      rows.forEach(row => {
        row.metadata = JSON.parse(row.metadata || "{}");
      });

      resolve(rows);

    });

  });

}

module.exports = {
  insertEvent,
  getEvents
};