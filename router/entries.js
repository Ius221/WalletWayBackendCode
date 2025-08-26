const express = require('express');
const entryController = require('../Controller/entry');


const router = express.Router();

router.post('/api/setentry', entryController.setEntry)

router.get('/api/getentries', entryController.getEntry)

module.exports = router;