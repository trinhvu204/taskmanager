const express = require('express');
const router = express.Router();
const TaskController = require('../controllers/TaskController');

router.get('/', TaskController.index);
router.post('/', TaskController.create);

// 👇 THÊM DÒNG NÀY 👇
router.put('/:id', TaskController.update); 

module.exports = router;