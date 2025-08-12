const express2 = require('express');
const router = express2.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', require('../middleware/auth').protect, authController.getMe);

module.exports = router;

