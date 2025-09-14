const router = require('express').Router();
const isAuth = require('../middlewares/isAuth');
const { checkIn, checkOut } = require('../controllers/recordController');

router.post('/in', isAuth, checkIn);
router.post('/out', isAuth, checkOut);

module.exports = router;