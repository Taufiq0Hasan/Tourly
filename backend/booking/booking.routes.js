const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const bookingController = require('./booking.controller');

// Validation rules
const bookingValidation = [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('phone').trim().notEmpty().withMessage('Phone number is required'),
    body('travelers').isInt({ min: 1 }).withMessage('Number of travelers must be at least 1'),
    body('date').isISO8601().withMessage('Please enter a valid date'),
    body('package').trim().notEmpty().withMessage('Please select a package'),
    body('hotel').trim().notEmpty().withMessage('Please select a hotel')
];

// Routes
router.post('/', bookingValidation, bookingController.createBooking);
router.get('/', bookingController.getBookings);

module.exports = router;
