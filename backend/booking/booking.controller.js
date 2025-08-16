const Booking = require('../models/booking.model');
const { validationResult } = require('express-validator');

exports.createBooking = async (req, res, next) => {
    try {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false,
                errors: errors.array() 
            });
        }

        const { name, email, phone, travelers, date, package: packageName, hotel, specialRequests } = req.body;
        
        // Create new booking
        const booking = new Booking({
            name,
            email,
            phone,
            travelers: parseInt(travelers, 10),
            date: new Date(date),
            package: packageName,
            hotel,
            specialRequests,
            status: 'pending',
            createdAt: new Date()
        });

        // Save booking to database
        await booking.save();

        // Send success response
        res.status(201).json({
            success: true,
            message: 'Booking created successfully',
            data: booking
        });

    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating booking',
            error: error.message
        });
    }
};

// Add more controller methods as needed
exports.getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching bookings',
            error: error.message
        });
    }
};
