const Trainer = require('../models/Trainer');

// Get all trainers
const getAllTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.find().populate('user').populate('assignedMembers');
    res.json(trainers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get trainer by ID
const getTrainerById = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id)
      .populate('user')
      .populate('assignedMembers');
    if (!trainer) {
      return res.status(404).json({ message: 'Trainer not found' });
    }
    res.json(trainer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create trainer
const createTrainer = async (req, res) => {
  try {
    const { user, specialization, certification, hourlyRate, availability } = req.body;

    const trainer = new Trainer({
      user,
      specialization,
      certification,
      hourlyRate,
      availability,
    });

    await trainer.save();
    const populatedTrainer = await trainer.populate('user');
    res.status(201).json(populatedTrainer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update trainer
const updateTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).populate('user');
    res.json(trainer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete trainer
const deleteTrainer = async (req, res) => {
  try {
    await Trainer.findByIdAndDelete(req.params.id);
    res.json({ message: 'Trainer deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllTrainers,
  getTrainerById,
  createTrainer,
  updateTrainer,
  deleteTrainer,
};
