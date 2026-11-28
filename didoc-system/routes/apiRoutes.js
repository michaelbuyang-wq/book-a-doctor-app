const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const { protect, JWT_SECRET } = require('../middleware/authMiddleware');

// ==================== AUTHENTICATION ====================
router.post('/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password, role, specialization, scheduleDays, startTime, endTime } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email sudah terdaftar di Didoc.' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const isApproved = role === 'doctor' ? false : true;

    const user = new User({
      name,
      email,
      phone,
      password: hashedPassword,
      role: role || 'patient',
      specialization: role === 'doctor' ? specialization : '',
      scheduleDays: scheduleDays || 'Senin - Jumat',
      startTime: startTime || '09:00',
      endTime: endTime || '15:00',
      isApproved
    });

    await user.save();
    const msg = role === 'doctor' 
      ? 'Registrasi dokter berhasil! Menunggu persetujuan Admin sebelum dapat login.' 
      : 'Registrasi pasien berhasil! Silakan masuk menggunakan akun Anda.';
    res.status(201).json({ message: msg });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'Email tidak terdaftar.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Password yang Anda masukkan salah.' });

    if (user.role === 'doctor' && !user.isApproved) {
      return res.status(403).json({ message: 'Akun dokter Anda masih menunggu persetujuan Admin.' });
    }

    const token = jwt.sign(
      { id: user._id, name: user.name, role: user.role, email: user.email },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        specialization: user.specialization
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==================== PATIENT ROUTES ====================
router.get('/doctors', protect(['patient', 'admin']), async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor', isApproved: true }).select('-password');
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/appointments', protect(['patient']), async (req, res) => {
  try {
    const { doctorId, appointmentDate, timeSlot, symptoms } = req.body;
    const patient = await User.findById(req.user.id);

    const activeCount = await Appointment.countDocuments({
      doctorId,
      appointmentDate,
      status: { $in: ['Confirmed', 'In-Progress'] }
    });

    const queueNumber = activeCount + 1;
    const estimatedWaitMinutes = activeCount * 15;

    const appointment = new Appointment({
      patientId: patient._id,
      patientName: patient.name,
      patientPhone: patient.phone,
      doctorId,
      appointmentDate,
      timeSlot,
      queueNumber,
      estimatedWaitMinutes,
      symptoms
    });

    await appointment.save();
    res.status(201).json({
      message: 'Janji temu berhasil dikonfirmasi!',
      data: appointment
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Slot jam tersebut sudah dipesan pasien lain. Silakan pilih jam lain.' });
    }
    res.status(400).json({ message: err.message });
  }
});

router.get('/patient/appointments', protect(['patient']), async (req, res) => {
  try {
    const list = await Appointment.find({ patientId: req.user.id })
      .populate('doctorId', 'name specialization')
      .sort({ appointmentDate: -1, queueNumber: 1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/patient/appointments/:id/cancel', protect(['patient']), async (req, res) => {
  try {
    const app = await Appointment.findOneAndUpdate(
      { _id: req.params.id, patientId: req.user.id },
      { status: 'Cancelled' },
      { new: true }
    );
    res.json({ message: 'Janji temu berhasil dibatalkan.', data: app });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ==================== DOCTOR ROUTES ====================
router.get('/doctor/profile', protect(['doctor']), async (req, res) => {
  const doc = await User.findById(req.user.id).select('-password');
  res.json(doc);
});

router.put('/doctor/schedule', protect(['doctor']), async (req, res) => {
  try {
    const { scheduleDays, startTime, endTime, isAvailableToday } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.user.id,
      { scheduleDays, startTime, endTime, isAvailableToday },
      { new: true }
    ).select('-password');
    res.json({ message: 'Jadwal & status ketersediaan berhasil disimpan.', data: updated });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/doctor/appointments', protect(['doctor']), async (req, res) => {
  try {
    const list = await Appointment.find({ doctorId: req.user.id })
      .sort({ appointmentDate: 1, queueNumber: 1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/doctor/appointments/:id', protect(['doctor']), async (req, res) => {
  try {
    const { status, doctorNotes } = req.body;
    const updated = await Appointment.findOneAndUpdate(
      { _id: req.params.id, doctorId: req.user.id },
      { status, doctorNotes },
      { new: true }
    );
    res.json({ message: `Status pasien diperbarui menjadi ${status}.`, data: updated });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ==================== ADMIN ROUTES ====================
router.get('/admin/doctors', protect(['admin']), async (req, res) => {
  const doctors = await User.find({ role: 'doctor' }).select('-password').sort({ createdAt: -1 });
  res.json(doctors);
});

router.patch('/admin/doctors/:id/approve', protect(['admin']), async (req, res) => {
  try {
    const { isApproved } = req.body;
    await User.findByIdAndUpdate(req.params.id, { isApproved });
    res.json({ message: isApproved ? 'Dokter telah disetujui dan aktif.' : 'Status dokter dinonaktifkan.' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/admin/appointments', protect(['admin']), async (req, res) => {
  try {
    const list = await Appointment.find()
      .populate('doctorId', 'name specialization')
      .sort({ appointmentDate: -1, queueNumber: 1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/admin/appointments/:id/status', protect(['admin']), async (req, res) => {
  try {
    const { status } = req.body;
    await Appointment.findByIdAndUpdate(req.params.id, { status });
    res.json({ message: `Status janji temu diperbarui menjadi ${status}.` });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
