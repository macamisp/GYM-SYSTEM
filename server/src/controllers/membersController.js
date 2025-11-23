const Member = require('../models/Member');
const User = require('../models/User');
const Subscription = require('../models/Subscription');

// Get all members
const getAllMembers = async (req, res) => {
  try {
    const members = await Member.find()
      .populate('user')
      .populate('subscription')
      .populate('trainers');
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get member by ID
const getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id)
      .populate('user')
      .populate('subscription')
      .populate('trainers');
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create member
const createMember = async (req, res) => {
  try {
    const { user, dateOfBirth, gender, address, emergencyContact } = req.body;

    const member = new Member({
      user,
      dateOfBirth,
      gender,
      address,
      emergencyContact,
    });

    await member.save();
    const populatedMember = await member.populate('user').populate('subscription');
    res.status(201).json(populatedMember);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update member
const updateMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate('user')
      .populate('subscription');
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete member
const deleteMember = async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.json({ message: 'Member deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Assign trainer to member
const assignTrainer = async (req, res) => {
  try {
    const { memberId, trainerId } = req.body;
    const member = await Member.findByIdAndUpdate(
      memberId,
      { $addToSet: { trainers: trainerId } },
      { new: true }
    ).populate('trainers');
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
  assignTrainer,
};
