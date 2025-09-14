const router = require('express').Router();
const validate = require('../middlewares/validate');
const Joi = require('joi');
const { register, login } = require('../controllers/authController');

const regSchema = Joi.object({
  fullName: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'employee'),
  shiftId: Joi.number().integer()
});
const logSchema = Joi.object({ email: Joi.string().email().required(), password: Joi.string().required() });

router.post('/register', validate(regSchema), register);
router.post('/login', validate(logSchema), login);

module.exports = router;