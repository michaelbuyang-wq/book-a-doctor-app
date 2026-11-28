require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const apiRoutes = require('./routes/apiRoutes');
const User = require('./models/User');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', apiRoutes);

// Seed data awal untuk 3 peran: Admin, Dokter, dan Pasien
const seedDatabase = async () => {
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    const defaultPassword = await bcrypt.hash('123456', 10);
    await User.insertMany([
      {
        name: 'Administrator Didoc',
        email: 'admin@didoc.com',
        phone: '081100001111',
        password: defaultPassword,
        role: 'admin',
        isApproved: true
      },
      {
        name: 'dr. Andi Wijaya, Sp.PD',
        email: 'andi@didoc.com',
        phone: '081211112222',
        password: defaultPassword,
        role: 'doctor',
        specialization: 'Penyakit Dalam',
        scheduleDays: 'Senin - Jumat',
        startTime: '09:00',
        endTime: '14:00',
        isAvailableToday: true,
        isApproved: true
      },
      {
        name: 'dr. Siti Rahmawati, Sp.A',
        email: 'siti@didoc.com',
        phone: '081233334444',
        password: defaultPassword,
        role: 'doctor',
        specialization: 'Spesialis Anak',
        scheduleDays: 'Senin - Sabtu',
        startTime: '10:00',
        endTime: '15:00',
        isAvailableToday: true,
        isApproved: true
      },
      {
        name: 'dr. Budi Santoso, Sp.JP',
        email: 'budi@didoc.com',
        phone: '081255556666',
        password: defaultPassword,
        role: 'doctor',
        specialization: 'Jantung & Pembuluh Darah',
        scheduleDays: 'Selasa - Kamis',
        startTime: '13:00',
        endTime: '17:00',
        isAvailableToday: true,
        isApproved: false
      },
      {
        name: 'Rina Marlina',
        email: 'pasien@didoc.com',
        phone: '081377778888',
        password: defaultPassword,
        role: 'patient',
        isApproved: true
      }
    ]);
    console.log('[Didoc Seed] Akun demo Admin, Dokter, dan Pasien siap digunakan.');
  }
};
seedDatabase();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`[Didoc Server] Berjalan di http://localhost:${PORT}`));
