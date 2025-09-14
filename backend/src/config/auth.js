const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

exports.hash = pwd => bcrypt.hashSync(pwd, +process.env.BCRYPT_ROUNDS);
exports.compare = (pwd, hash) => bcrypt.compareSync(pwd, hash);
exports.sign = payload => jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
exports.verify = token => jwt.verify(token, process.env.JWT_SECRET);