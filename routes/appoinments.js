const express3 = require('express');
const router3 = express3.Router();
const { protect, authorize } = require('../middleware/auth');
const appointmentController = require('../controllers/appointmentController');

// Patient books an appointment
router3.post('/', protect, appointmentController.createAppointment);
// Get logged-in user's appointments
router3.get('/', protect, appointmentController.getMyAppointments);

// Admin/Doctor routes
router3.get('/all', protect, authorize('admin','doctor'), appointmentController.getAllAppointments);
router3.put('/:id/status', protect, authorize('admin','doctor'), appointmentController.updateStatus);

module.exports = router3;