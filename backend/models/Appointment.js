const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: { type: Date, required: true },
  status: {
    type: String,
    enum: ['agendado', 'confirmado', 'cancelado'],
    default: 'agendado',
  },
  notes: String,
  weatherAlert: String, // para armazenar alerta de clima
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Appointment', appointmentSchema);
