const express = require('express');
const router = express.Router();
const { facultyLogin, applyLeave, updateAttendance, getFacultyData, getAllStudents } = require('../controllers/facultyController');

// Faculty login route
router.post('/login', facultyLogin);

// Apply for leave
router.post('/apply-leave', applyLeave);

// Update student attendance
router.post('/update-attendance', updateAttendance);

// Get all students data
router.get('/students', getAllStudents);

// Get faculty data by faculty ID
router.get('/:facultyId', getFacultyData);

module.exports = router;