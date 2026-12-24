CREATE TABLE IF NOT EXISTS categorias (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre      TEXT NOT NULL UNIQUE,
  descripcion TEXT
);

CREATE TABLE IF NOT EXISTS productos (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  categoria_id INTEGER NOT NULL,
  nombre       TEXT NOT NULL,
  descripcion  TEXT,
  precio       REAL NOT NULL CHECK (precio > 0),
  stock        INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  imagen_url   TEXT,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE RESTRICT
);

INSERT OR IGNORE INTO categorias (nombre, descripcion) VALUES
  ('Portátiles', 'Computadores portátiles'),
  ('Celulares', 'Teléfonos inteligentes'),
  ('Accesorios', 'Teclados, ratones y audífonos');
