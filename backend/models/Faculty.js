const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  facultyId: {
    type: String,
    required: true,
    unique: true
  },
  fullName: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  subjects: [{
    type: String
  }],
  education: {
    type: String,
    required: true
  },
  leaves: [{
    reason: String,
    startDate: Date,
    endDate: Date,
    appliedDate: Date,
    assignedTo: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    }
  }],
  totalLeaves: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Faculty', facultySchema);