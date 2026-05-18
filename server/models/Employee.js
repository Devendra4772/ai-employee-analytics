const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true
  },
  department: {
    type: String,
    required: [true, 'Department is required']
  },
  skills: {
    type: [String],
    required: [true, 'At least one skill is required']
  },
  performanceScore: {
    type: Number,
    required: [true, 'Performance score is required'],
    min: 0,
    max: 100
  },
  experience: {
    type: Number,
    required: [true, 'Experience in years is required'],
    min: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
