const mongoose2 = require('mongoose');

const AppointmentSchema = new mongoose2.Schema({
  patient: { type: mongoose2.Schema.Types.ObjectId, ref: 'User', required: true },
  doctor: { type: mongoose2.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, required: true },
  timeSlot: { type: String }, // e.g. "10:00-10:30"
  reason: { type: String },
  status: { type: String, enum: ['pending','approved','rejected','completed'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose2.model('Appointment', AppointmentSchema);
