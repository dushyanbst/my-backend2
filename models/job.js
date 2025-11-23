// backend/models/Job.js
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  role: { type: String, required: true },
  ctc: { type: String, required: true },
  location: { type: String, default: 'Remote' },
  applyLink: { type: String, required: true },
  eligibility: { type: String },
  deadline: { type: Date },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);