const express = require('express');
const router = express.Router();
const { hodLogin, getAllFaculty, getAllStudents, updateLeaveStatus, getAllLeaves } = require('../controllers/hodController');

// HOD login route
router.post('/login', hodLogin);

// Get all faculty data
router.get('/faculty', getAllFaculty);

// Get all students data
router.get('/students', getAllStudents);

// Get all leaves
router.get('/leaves', getAllLeaves);

// Update leave status (approve/reject)
router.post('/update-leave-status', updateLeaveStatus);

module.exports = router;