const express = require('express');
const router = express.Router();
const GroupController = require('../controllers/GroupController');

router.post('/create', GroupController.create);
router.get('/list', GroupController.list);

module.exports = router;