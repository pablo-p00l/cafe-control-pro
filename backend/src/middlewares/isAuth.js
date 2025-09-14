const { verify } = require('../config/auth');

module.exports = (req, res, next) => {
  const hdr = req.headers.authorization || '';
  const token = hdr.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'No token' });
  try {
    req.user = verify(token);
    next();
  } catch {
    return res.status(401).json({ msg: 'Token inválido' });
  }
};