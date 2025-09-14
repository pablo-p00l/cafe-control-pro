const db = require('../config/db');

function now() { return new Date().toISOString(); }

exports.checkIn = (req, res) => {
  const userId = req.user.id;
  const today = new Date().toISOString().slice(0, 10);
  const exist = db.prepare('SELECT * FROM records WHERE userId = ? AND date = ?').get(userId, today);
  if (exist) return res.status(409).json({ msg: 'Ya fichaste entrada' });
  const stmt = db.prepare('INSERT INTO records (userId, date, checkIn) VALUES (?,?,?)');
  const info = stmt.run(userId, today, now());
  res.json({ id: info.lastInsertRowid, checkIn: now() });
};

exports.checkOut = (req, res) => {
  const userId = req.user.id;
  const today = new Date().toISOString().slice(0, 10);
  const rec = db.prepare('SELECT * FROM records WHERE userId = ? AND date = ?').get(userId, today);
  if (!rec) return res.status(404).json({ msg: 'No hay entrada' });
  if (rec.checkOut) return res.status(409).json({ msg: 'Ya fichaste salida' });
  db.prepare('UPDATE records SET checkOut = ?, status = "closed" WHERE id = ?').run(now(), rec.id);
  res.json({ msg: 'Salida registrada' });
};