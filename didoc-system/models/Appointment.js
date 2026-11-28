const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  patientName: { type: String, required: true },
  patientPhone: { type: String, required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  appointmentDate: { type: String, required: true },
  timeSlot: { type: String, required: true },
  queueNumber: { type: Number, required: true },
  estimatedWaitMinutes: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ['Confirmed', 'In-Progress', 'Completed', 'Cancelled'], 
    default: 'Confirmed' 
  },
  symptoms: { type: String, default: '' },
  doctorNotes: { type: String, default: '' }
}, { timestamps: true });

appointmentSchema.index(
  { doctorId: 1, appointmentDate: 1, timeSlot: 1 }, 
  { unique: true, partialFilterExpression: { status: { $ne: 'Cancelled' } } }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
