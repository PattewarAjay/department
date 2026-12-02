const Faculty = require('../models/Faculty');
const Student = require('../models/Student');

const facultyLogin = async (req, res) => {
  try {
    const { facultyId, password } = req.body;
    
    if (facultyId !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const faculty = await Faculty.findOne({ facultyId });
    
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }
    
    res.json({
      success: true,
      faculty: {
        facultyId: faculty.facultyId,
        fullName: faculty.fullName,
        department: faculty.department,
        subjects: faculty.subjects,
        education: faculty.education,
        totalLeaves: faculty.totalLeaves,
        leaves: faculty.leaves
      }
    });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const applyLeave = async (req, res) => {
  try {
    const { facultyId, reason, startDate, endDate, assignedTo } = req.body;
    
    const faculty = await Faculty.findOne({ facultyId });
    
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }
    
    const newLeave = {
      reason,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      appliedDate: new Date(),
      assignedTo,
      status: 'pending'
    };
    
    faculty.leaves.push(newLeave);
    faculty.totalLeaves += 1;
    
    await faculty.save();
    
    res.json({ message: 'Leave applied successfully', leave: newLeave });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateAttendance = async (req, res) => {
  try {
    const { rollNo, date, status } = req.body;
    
    const student = await Student.findOne({ rollNo });
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    const attendanceDate = new Date(date);
    const existingRecord = student.attendanceRecords.find(
      record => record.date.toDateString() === attendanceDate.toDateString()
    );
    
    if (existingRecord) {
      return res.status(400).json({ message: 'Attendance already marked for this date' });
    }
    
    // Add new attendance record
    student.attendanceRecords.push({
      date: attendanceDate,
      status: status
    });
    
    // Update counters
    student.totalDays += 1;
    if (status === 'present') {
      student.totalDaysPresent += 1;
    }
    
    // Calculate attendance percentage
    student.attendancePercentage = Math.round((student.totalDaysPresent / student.totalDays) * 100);
    
    await student.save();
    
    res.json({ 
      message: 'Attendance updated successfully',
      rollNo: student.rollNo,
      attendancePercentage: student.attendancePercentage,
      totalDaysPresent: student.totalDaysPresent,
      totalDays: student.totalDays
    });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getFacultyData = async (req, res) => {
  try {
    const { facultyId } = req.params;
    const faculty = await Faculty.findOne({ facultyId });
    
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }
    
    res.json({ faculty });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find({});
    res.json({ students });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  facultyLogin,
  applyLeave,
  updateAttendance,
  getFacultyData,
  getAllStudents
};