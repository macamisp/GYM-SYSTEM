const express = require('express');
const {
  getAllSchedules,
  getSchedulesByMember,
  getSchedulesByTrainer,
  createSchedule,
  updateSchedule,
  cancelSchedule,
} = require('../controllers/scheduleController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/roles');

const router = express.Router();

router.get('/', authMiddleware, getAllSchedules);
router.get('/member/:memberId', authMiddleware, getSchedulesByMember);
router.get('/trainer/:trainerId', authMiddleware, getSchedulesByTrainer);
router.post('/', authMiddleware, createSchedule);
router.put('/:id', authMiddleware, roleMiddleware('admin', 'trainer'), updateSchedule);
router.put('/:id/cancel', authMiddleware, cancelSchedule);

module.exports = router;
