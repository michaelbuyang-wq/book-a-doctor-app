const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, default: '-' },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['patient', 'doctor', 'admin'], 
    default: 'patient' 
  },
  // Khusus Dokter
  specialization: { type: String, default: '' },
  scheduleDays: { type: String, default: 'Senin - Jumat' },
  startTime: { type: String, default: '09:00' },
  endTime: { type: String, default: '15:00' },
  isAvailableToday: { type: Boolean, default: true },
  isApproved: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
