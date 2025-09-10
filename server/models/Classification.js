const mongoose = require('mongoose');

const ClassificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  domain: { type: String, required: true },
  category: {
    type: String,
    enum: ['productive', 'unproductive', 'neutral'],
    default: 'neutral',
  },
});

ClassificationSchema.index({ user: 1, domain: 1 }, { unique: true });

module.exports = mongoose.model('Classification', ClassificationSchema);