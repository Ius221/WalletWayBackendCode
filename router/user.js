const express = require('express');

const userController = require('../Controller/user')
const router = express.Router();

router.get('/', (req, res, _) => {
  res.send("Mongoose connected");
  res.end();
})

router.post('/api/user', userController.formSubmit)

router.get('/api/user', (req, res, _) => {
  console.log(req.body)
  res.send("Mongoose connected GET REQUEST");
  res.end();
})

module.exports = router;