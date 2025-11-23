const express = require('express');
const {
  getAllPayments,
  getPaymentsByMember,
  createPayment,
  updatePaymentStatus,
  refundPayment,
} = require('../controllers/paymentController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/roles');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware('admin'), getAllPayments);
router.get('/member/:memberId', authMiddleware, getPaymentsByMember);
router.post('/', authMiddleware, createPayment);
router.put('/:id/status', authMiddleware, roleMiddleware('admin'), updatePaymentStatus);
router.post('/:id/refund', authMiddleware, roleMiddleware('admin'), refundPayment);

module.exports = router;
