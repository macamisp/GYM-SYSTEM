const Schedule = require('../models/Schedule');

// Get all schedules
const getAllSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .populate('member')
      .populate('trainer');
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get schedules for member
const getSchedulesByMember = async (req, res) => {
  try {
    const schedules = await Schedule.find({ member: req.params.memberId })
      .populate('member')
      .populate('trainer');
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get schedules for trainer
const getSchedulesByTrainer = async (req, res) => {
  try {
    const schedules = await Schedule.find({ trainer: req.params.trainerId })
      .populate('member')
      .populate('trainer');
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create schedule
const createSchedule = async (req, res) => {
  try {
    const { member, trainer, sessionDate, startTime, endTime, sessionType, duration } = req.body;

    const schedule = new Schedule({
      member,
      trainer,
      sessionDate,
      startTime,
      endTime,
      sessionType,
      duration,
    });

    await schedule.save();
    const populatedSchedule = await schedule.populate('member').populate('trainer');
    res.status(201).json(populatedSchedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update schedule
const updateSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate('member')
      .populate('trainer');
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel schedule
const cancelSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllSchedules,
  getSchedulesByMember,
  getSchedulesByTrainer,
  createSchedule,
  updateSchedule,
  cancelSchedule,
};
