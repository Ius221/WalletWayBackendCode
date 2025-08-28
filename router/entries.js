// const { userMiddleware } from '../middleware/user';
const userMiddleware = require("../middleware/user")

const express = require('express');
const entryController = require('../Controller/entry');


const router = express.Router();

router.post('/api/setentry', userMiddleware, entryController.setEntry)

router.get('/api/getentries', userMiddleware, entryController.getEntry)

module.exports = router;