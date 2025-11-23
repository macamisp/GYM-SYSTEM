const express = require('express');
const {
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
  assignTrainer,
} = require('../controllers/membersController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/roles');

const router = express.Router();

router.get('/', authMiddleware, getAllMembers);
router.get('/:id', authMiddleware, getMemberById);
router.post('/', authMiddleware, roleMiddleware('admin'), createMember);
router.put('/:id', authMiddleware, roleMiddleware('admin'), updateMember);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), deleteMember);
router.post('/assign-trainer', authMiddleware, roleMiddleware('admin'), assignTrainer);

module.exports = router;
