const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true
    },
    travelers: {
        type: Number,
        required: [true, 'Number of travelers is required'],
        min: [1, 'At least one traveler is required']
    },
    date: {
        type: Date,
        required: [true, 'Date is required']
    },
    package: {
        type: String,
        required: [true, 'Package selection is required']
    },
    hotel: {
        type: String,
        required: [true, 'Hotel selection is required']
    },
    specialRequests: {
        type: String,
        default: 'No special requests'
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled'],
        default: 'pending'
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Add indexes for frequently queried fields
bookingSchema.index({ email: 1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ date: 1 });

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;
