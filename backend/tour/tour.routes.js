const express = require('express');
const tourController = require('./tour.controller');
const auth = require('../auth/auth.middleware');

const router = express.Router();

router.post('/', auth, tourController.create); // Create booking (protected)
router.get('/', tourController.getAll); // Get all bookings
router.get('/:id', tourController.getById); // Get booking by ID
router.put('/:id', auth, tourController.update); // Update booking (protected)
router.delete('/:id', auth, tourController.delete); // Delete booking (protected)

module.exports = router;
