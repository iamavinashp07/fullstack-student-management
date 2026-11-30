const express = require('express');
const c = require('../controllers/studentController');

const router = express.Router();

router.post('/', c.createStudent);
router.get('/', c.getStudents);
router.get('/:id', c.getStudentById);
router.put('/:id', c.updateStudent);
router.delete('/:id', c.deleteStudent);

module.exports = router;
