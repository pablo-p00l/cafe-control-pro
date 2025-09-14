const router = require('express').Router();
const db = require('../config/db');
const isAuth = require('../middlewares/isAuth');

router.get('/', isAuth, (req, res) => {
  const users = db.prepare('SELECT id, fullName, email, role, shiftId FROM users WHERE isActive = 1').all();
  res.json(users);
});

router.post('/', isAuth, (req, res) => {
  const { fullName, email, password, role, shiftId } = req.body;
  const stmt = db.prepare('INSERT INTO users (fullName, email, password, role, shiftId) VALUES (?,?,?,?,?)');
  const pwd = require('bcryptjs').hashSync(password, 10);
  const info = stmt.run(fullName, email, pwd, role, shiftId);
  res.json({ id: info.lastInsertRowid });
});

module.exports = router;