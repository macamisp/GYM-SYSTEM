const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/User');
const Role = require('../models/Role');
const Member = require('../models/Member');
const Trainer = require('../models/Trainer');
const Subscription = require('../models/Subscription');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Role.deleteMany({}),
      Member.deleteMany({}),
      Trainer.deleteMany({}),
      Subscription.deleteMany({}),
    ]);
    console.log('Cleared existing data');

    // Create roles
    const adminRole = await Role.create({
      name: 'admin',
      permissions: {
        canManageMembers: true,
        canManageTrainers: true,
        canManageSchedules: true,
        canProcessPayments: true,
        canViewReports: true,
      },
    });

    const trainerRole = await Role.create({
      name: 'trainer',
      permissions: {
        canManageMembers: false,
        canManageTrainers: false,
        canManageSchedules: true,
        canProcessPayments: false,
        canViewReports: false,
      },
    });

    const memberRole = await Role.create({
      name: 'member',
      permissions: {
        canManageMembers: false,
        canManageTrainers: false,
        canManageSchedules: false,
        canProcessPayments: false,
        canViewReports: false,
      },
    });

    console.log('Created roles');

    // Create admin user
    const adminUser = await User.create({
      email: 'admin@gym.com',
      password: 'admin123',
      role: adminRole._id,
      profile: {
        firstName: 'Admin',
        lastName: 'User',
        phone: '1234567890',
      },
    });

    console.log('Created admin user:', adminUser.email);

    // Create trainer users
    const trainer1 = await User.create({
      email: 'trainer1@gym.com',
      password: 'trainer123',
      role: trainerRole._id,
      profile: {
        firstName: 'John',
        lastName: 'Smith',
        phone: '9876543210',
      },
    });

    const trainer2 = await User.create({
      email: 'trainer2@gym.com',
      password: 'trainer123',
      role: trainerRole._id,
      profile: {
        firstName: 'Jane',
        lastName: 'Doe',
        phone: '9876543211',
      },
    });

    console.log('Created trainer users');

    // Create member users
    const member1 = await User.create({
      email: 'member1@gym.com',
      password: 'member123',
      role: memberRole._id,
      profile: {
        firstName: 'Alice',
        lastName: 'Johnson',
        phone: '5555555555',
      },
    });

    const member2 = await User.create({
      email: 'member2@gym.com',
      password: 'member123',
      role: memberRole._id,
      profile: {
        firstName: 'Bob',
        lastName: 'Williams',
        phone: '5555555556',
      },
    });

    console.log('Created member users');

    // Create trainer profiles
    const trainerProfile1 = await Trainer.create({
      user: trainer1._id,
      specialization: ['strength', 'cardio'],
      certification: {
        name: 'NASM Certified Personal Trainer',
        issuedDate: new Date('2020-01-15'),
        expiryDate: new Date('2025-01-15'),
      },
      hourlyRate: 50,
      availability: {
        monday: { start: '08:00', end: '18:00' },
        tuesday: { start: '08:00', end: '18:00' },
        wednesday: { start: '08:00', end: '18:00' },
        thursday: { start: '08:00', end: '18:00' },
        friday: { start: '08:00', end: '18:00' },
      },
    });

    const trainerProfile2 = await Trainer.create({
      user: trainer2._id,
      specialization: ['yoga', 'flexibility'],
      certification: {
        name: 'Yoga Alliance Certified',
        issuedDate: new Date('2019-06-10'),
        expiryDate: new Date('2026-06-10'),
      },
      hourlyRate: 45,
      availability: {
        monday: { start: '09:00', end: '17:00' },
        wednesday: { start: '09:00', end: '17:00' },
        friday: { start: '09:00', end: '17:00' },
      },
    });

    console.log('Created trainer profiles');

    // Create subscriptions
    const subscription1 = await Subscription.create({
      plan: 'premium',
      price: 99.99,
      status: 'active',
      autoRenew: true,
    });

    const subscription2 = await Subscription.create({
      plan: 'standard',
      price: 49.99,
      status: 'active',
      autoRenew: true,
    });

    console.log('Created subscriptions');

    // Create member profiles
    const memberProfile1 = await Member.create({
      user: member1._id,
      dateOfBirth: new Date('1990-05-20'),
      gender: 'female',
      address: '123 Main St, City, State 12345',
      emergencyContact: {
        name: 'Emergency Contact 1',
        phone: '5555555550',
      },
      subscription: subscription1._id,
      trainers: [trainerProfile1._id],
      metrics: {
        height: 165,
        weight: 65,
        bodyFat: 22,
        lastUpdated: new Date(),
      },
    });

    const memberProfile2 = await Member.create({
      user: member2._id,
      dateOfBirth: new Date('1985-10-15'),
      gender: 'male',
      address: '456 Oak St, City, State 12345',
      emergencyContact: {
        name: 'Emergency Contact 2',
        phone: '5555555551',
      },
      subscription: subscription2._id,
      trainers: [trainerProfile2._id],
      metrics: {
        height: 180,
        weight: 85,
        bodyFat: 18,
        lastUpdated: new Date(),
      },
    });

    console.log('Created member profiles');

    // Update trainer assigned members
    await Trainer.findByIdAndUpdate(trainerProfile1._id, {
      assignedMembers: [memberProfile1._id],
    });

    await Trainer.findByIdAndUpdate(trainerProfile2._id, {
      assignedMembers: [memberProfile2._id],
    });

    console.log('Updated trainer assigned members');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
