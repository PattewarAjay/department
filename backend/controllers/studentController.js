const Student = require('../models/Student');

const studentLogin = async (req, res) => {
  try {
    const { rollNo, password } = req.body;
    
    // Check if rollNo and password match (password = rollNo)
    if (rollNo !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // Find student in database
    const student = await Student.findOne({ rollNo });
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    // Return student data
    res.json({
      success: true,
      student: {
        rollNo: student.rollNo,
        fullName: student.fullName,
        fatherName: student.fatherName,
        motherName: student.motherName,
        backlogSubjects: student.backlogSubjects,
        cgpa: student.cgpa,
        address: student.address,
        phoneNo: student.phoneNo,
        attendancePercentage: student.attendancePercentage
      }
    });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getStudentData = async (req, res) => {
  try {
    const { rollNo } = req.params;
    const student = await Student.findOne({ rollNo });
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    res.json({ student });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  studentLogin,
  getStudentData
};