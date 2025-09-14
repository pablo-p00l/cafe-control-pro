const db = require('../config/db');
const { hash, compare, sign } = require('../config/auth');

exports.register = async (req, res) => {
  const { fullName, email, password, role = 'employee', shiftId } = req.body;
  const stmt = db.prepare('INSERT INTO users (fullName,email,password,role,shiftId) VALUES (?,?,?,?,?)');
  try {
    const pwd = hash(password);
    const info = stmt.run(fullName, email, pwd, role, shiftId);
    res.json({ id: info.lastInsertRowid });
  } catch (e) {
    if (e.code === 'SQLITE_CONSTRAINT') return res.status(409).json({ msg: 'Email duplicado' });
    throw e;
  }
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !compare(password, user.password)) return res.status(401).json({ msg: 'Credenciales inválidas' });
  const token = sign({ id: user.id, role: user.role });
  res.json({ token, user: { id: user.id, fullName: user.fullName, role: user.role } });
};