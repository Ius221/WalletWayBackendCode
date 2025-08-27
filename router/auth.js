const express = require('express');

const router = express.Router();

const authController = require('../Controller/auth')

router.get('/api/userLogin', authController.getUserLogin)

router.post('/api/userlogin', authController.postUserLogin)

module.exports = router;