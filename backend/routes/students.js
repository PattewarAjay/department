const express = require('express');
const router = express.Router();
const { studentLogin, getStudentData } = require('../controllers/studentController');

// Student login route
router.post('/login', studentLogin);

// Get student data by roll number
router.get('/:rollNo', getStudentData);

module.exports = router;