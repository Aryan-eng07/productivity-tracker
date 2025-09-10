const mongoose = require('mongoose');

const TimeLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  url: { type: String, required: true },
  domain: { type: String, required: true },
  duration: { type: Number, required: true }, // in seconds
  endTime: { type: Date, required: true },
});

module.exports = mongoose.model('TimeLog', TimeLogSchema);