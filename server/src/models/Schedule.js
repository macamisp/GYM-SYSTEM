const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema(
  {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Member',
      required: true,
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trainer',
      required: true,
    },
    sessionDate: {
      type: Date,
      required: true,
    },
    startTime: String,
    endTime: String,
    sessionType: {
      type: String,
      enum: ['one-on-one', 'group', 'class'],
      default: 'one-on-one',
    },
    duration: Number, // in minutes
    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled', 'no-show'],
      default: 'scheduled',
    },
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Schedule', scheduleSchema);
