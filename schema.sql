CREATE TABLE IF NOT EXISTS reservas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  folio TEXT UNIQUE NOT NULL,
  creado TEXT NOT NULL,
  servicio TEXT NOT NULL,
  fecha TEXT NOT NULL,
  horario TEXT,
  adultos INTEGER NOT NULL,
  ninos INTEGER NOT NULL DEFAULT 0,
  nombre TEXT NOT NULL,
  telefono TEXT NOT NULL,
  email TEXT,
  extras TEXT,
  notas TEXT,
  estado TEXT NOT NULL DEFAULT 'nueva',
  notas_internas TEXT
);
CREATE INDEX IF NOT EXISTS idx_reservas_fecha ON reservas(fecha);
