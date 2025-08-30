const express = require('express');

const userController = require('../Controller/user')
const router = express.Router();

router.get('/', (req, res, _) => {
  res.send("Mongoose connected");
  res.end();
})

router.post('/api/user', userController.formSubmit)

router.post('/api/getuser',userController.getUser)

router.get('/api/user', userController.userData)

module.exports = router;