const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  rollNo: {
    type: String,
    required: true,
    unique: true
  },
  fullName: {
    type: String,
    required: true
  },
  fatherName: {
    type: String,
    required: true
  },
  motherName: {
    type: String,
    required: true
  },
  backlogSubjects: [{
    type: String
  }],
  cgpa: {
    type: Number,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  phoneNo: {
    type: String,
    required: true
  },
  attendancePercentage: {
    type: Number,
    default: 0
  },
  totalDaysPresent: {
    type: Number,
    default: 0
  },
  totalDays: {
    type: Number,
    default: 0
  },
  attendanceRecords: [{
    date: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ['present', 'absent'],
      required: true
    }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);