const express = require('express');
const entryController = require('../Controller/entry');


const router = express.Router();

router.post('/api/setentry', entryController.setEntry)

module.exports = router;