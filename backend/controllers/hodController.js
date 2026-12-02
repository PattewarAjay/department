const HOD = require('../models/HOD');
const Faculty = require('../models/Faculty');
const Student = require('../models/Student');

const hodLogin = async (req, res) => {
  try {
    const { hodId, secretPassword } = req.body;
    
    const hod = await HOD.findOne({ hodId });
    
    if (!hod || hod.secretPassword !== secretPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    res.json({
      success: true,
      hod: {
        hodId: hod.hodId,
        hodName: hod.hodName,
        branch: hod.branch,
        education: hod.education
      }
    });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.find({});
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

const updateLeaveStatus = async (req, res) => {
  try {
    const { facultyId, leaveId, status } = req.body;
    
    const faculty = await Faculty.findOne({ facultyId });
    
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }
    
    const leave = faculty.leaves.id(leaveId);
    
    if (!leave) {
      return res.status(404).json({ message: 'Leave not found' });
    }
    
    leave.status = status;
    await faculty.save();
    
    res.json({ 
      message: `Leave ${status} successfully`,
      leave: leave
    });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllLeaves = async (req, res) =>{
  try {
    const faculty = await Faculty.find({}, 'facultyId fullName leaves');
    
    const allLeaves = [];
    faculty.forEach(fac => {
      fac.leaves.forEach(leave => {
        allLeaves.push({
          leaveId: leave._id,
          facultyId: fac.facultyId,
          facultyName: fac.fullName,
          reason: leave.reason,
          startDate: leave.startDate,
          endDate: leave.endDate,
          appliedDate: leave.appliedDate,
          assignedTo: leave.assignedTo,
          status: leave.status
        });
      });
    });
    
    res.json({ leaves: allLeaves });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  hodLogin,
  getAllFaculty,
  getAllStudents,
  updateLeaveStatus,
  getAllLeaves
};