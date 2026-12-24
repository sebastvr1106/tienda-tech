// Conexión a SQLite usando el módulo incluido en Node.js
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');

const carpeta = path.join(__dirname, '..', 'database');
const db = new DatabaseSync(path.join(carpeta, 'tienda.db'));

// Obliga a respetar las llaves foráneas
db.exec('PRAGMA foreign_keys = ON');

// Crea las tablas y las categorías iniciales si no existen
db.exec(fs.readFileSync(path.join(carpeta, 'schema.sql'), 'utf8'));

module.exports = db;
