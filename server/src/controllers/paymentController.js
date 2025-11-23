const Payment = require('../models/Payment');
const Subscription = require('../models/Subscription');

// Get all payments
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('member')
      .populate('subscription');
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get payments for member
const getPaymentsByMember = async (req, res) => {
  try {
    const payments = await Payment.find({ member: req.params.memberId })
      .populate('member')
      .populate('subscription');
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create payment
const createPayment = async (req, res) => {
  try {
    const { member, subscription, amount, paymentMethod, description } = req.body;

    // TODO: Integrate with payment gateway (Stripe, PayPal, etc.)
    // This is a stub for payment processing

    const payment = new Payment({
      member,
      subscription,
      amount,
      paymentMethod,
      status: 'completed', // Mark as completed after gateway confirmation
      description,
      invoiceNumber: `INV-${Date.now()}`,
    });

    await payment.save();

    // Update subscription status if needed
    if (subscription) {
      const sub = await Subscription.findByIdAndUpdate(
        subscription,
        { status: 'active' },
        { new: true }
      );
    }

    const populatedPayment = await payment.populate('member').populate('subscription');
    res.status(201).json(populatedPayment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update payment status
const updatePaymentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate('member')
      .populate('subscription');
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Refund payment
const refundPayment = async (req, res) => {
  try {
    // TODO: Implement gateway refund logic
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status: 'refunded' },
      { new: true }
    );
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllPayments,
  getPaymentsByMember,
  createPayment,
  updatePaymentStatus,
  refundPayment,
};
