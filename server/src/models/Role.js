const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      enum: ['admin', 'trainer', 'member'],
      required: true,
      unique: true,
    },
    permissions: {
      canManageMembers: Boolean,
      canManageTrainers: Boolean,
      canManageSchedules: Boolean,
      canProcessPayments: Boolean,
      canViewReports: Boolean,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Role', roleSchema);
