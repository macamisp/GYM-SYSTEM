const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    dateOfBirth: Date,
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
    },
    address: String,
    emergencyContact: {
      name: String,
      phone: String,
    },
    membershipStatus: {
      type: String,
      enum: ['active', 'inactive', 'suspended'],
      default: 'active',
    },
    joinDate: {
      type: Date,
      default: Date.now,
    },
    subscription: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subscription',
    },
    trainers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Trainer',
      },
    ],
    metrics: {
      height: Number,
      weight: Number,
      bodyFat: Number,
      lastUpdated: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Member', memberSchema);
