const mongoose = require('mongoose');

const hodSchema = new mongoose.Schema({
  hodId: {
    type: String,
    required: true,
    unique: true
  },
  hodName: {
    type: String,
    required: true
  },
  secretPassword: {
    type: String,
    required: true
  },
  branch: {
    type: String,
    required: true
  },
  education: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('HOD', hodSchema);