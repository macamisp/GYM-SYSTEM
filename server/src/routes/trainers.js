const express = require('express');
const {
  getAllTrainers,
  getTrainerById,
  createTrainer,
  updateTrainer,
  deleteTrainer,
} = require('../controllers/trainersController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/roles');

const router = express.Router();

router.get('/', authMiddleware, getAllTrainers);
router.get('/:id', authMiddleware, getTrainerById);
router.post('/', authMiddleware, roleMiddleware('admin'), createTrainer);
router.put('/:id', authMiddleware, roleMiddleware('admin'), updateTrainer);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), deleteTrainer);

module.exports = router;
