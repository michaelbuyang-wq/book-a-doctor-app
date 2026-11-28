const API_URL = '/api';

// Helper Auth & Headers
function getToken() { return localStorage.getItem('didoc_token'); }
function getUser() {
  const u = localStorage.getItem('didoc_user');
  return u ? JSON.parse(u) : null;
}
function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`
  };
}

function showAlert(message, type = 'success') {
  const box = document.getElementById('alertBox');
  if (!box) return;
  box.textContent = message;
  box.className = `alert alert-${type}`;
  box.style.display = 'block';
  setTimeout(() => { box.style.display = 'none'; }, 5000);
}

function redirectByRole(role) {
  if (role === 'admin') window.location.href = 'admin.html';
  else if (role === 'doctor') window.location.href = 'doctor.html';
  else window.location.href = 'patient.html';
}

function logout() {
  localStorage.removeItem('didoc_token');
  localStorage.removeItem('didoc_user');
  window.location.href = 'index.html';
}

// ==================== SINGLE LOGIN PAGE LOGIC ====================
function switchAuthTab(tab) {
  document.getElementById('tabLogin').classList.toggle('active', tab === 'login');
  document.getElementById('tabRegister').classList.toggle('active', tab === 'register');
  document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';

  document.getElementById('authTitle').textContent = tab === 'login' ? 'Selamat Datang Kembali' : 'Buat Akun Didoc Baru';
  document.getElementById('authSubtitle').textContent = tab === 'login'
    ? 'Masuk dengan akun Anda — sistem akan mengarahkan ke dashboard sesuai peran Anda.'
    : 'Daftar sebagai Pasien atau ajukan pendaftaran Dokter spesialis.';
}

function toggleDoctorFields() {
  const role = document.getElementById('regRole').value;
  document.getElementById('doctorOnlyFields').style.display = role === 'doctor' ? 'block' : 'none';
}

function fillDemo(email) {
  switchAuthTab('login');
  document.getElementById('loginEmail').value = email;
  document.getElementById('loginPassword').value = '123456';
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  // Jika sudah login, langsung arahkan ke dashboard masing-masing
  const existingUser = getUser();
  if (existingUser && getToken()) {
    redirectByRole(existingUser.role);
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('didoc_token', data.token);
      localStorage.setItem('didoc_user', JSON.stringify(data.user));
      redirectByRole(data.user.role);
    } else {
      showAlert(data.message, 'error');
    }
  });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      role: document.getElementById('regRole').value,
      name: document.getElementById('regName').value,
      email: document.getElementById('regEmail').value,
      phone: document.getElementById('regPhone').value,
      password: document.getElementById('regPassword').value,
      specialization: document.getElementById('regSpec').value,
      scheduleDays: document.getElementById('regDays').value
    };

    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok) {
      showAlert(data.message, 'success');
      registerForm.reset();
      switchAuthTab('login');
    } else {
      showAlert(data.message, 'error');
    }
  });
}

// ==================== PATIENT DASHBOARD LOGIC ====================
async function initPatientDashboard() {
  const listEl = document.getElementById('doctorList');
  if (!listEl) return;

  const user = getUser();
  if (!user || user.role !== 'patient') {
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('navUserName').textContent = user.name;
  document.getElementById('welcomeHeading').textContent = `Halo, ${user.name}!`;

  const res = await fetch(`${API_URL}/doctors`, { headers: authHeaders() });
  const doctors = await res.json();

  const selectEl = document.getElementById('doctorSelect');
  listEl.innerHTML = '';
  selectEl.innerHTML = '<option value="">-- Pilih Dokter --</option>';

  doctors.forEach(doc => {
    const statusBadge = doc.isAvailableToday
      ? '<span class="badge badge-Completed">Tersedia</span>'
      : '<span class="badge badge-Cancelled">Tidak Praktik</span>';

    listEl.innerHTML += `
      <div class="doctor-card">
        <div>
          <h4>${doc.name}</h4>
          <p><strong>Spesialis:</strong> ${doc.specialization}</p>
          <p><strong>Jadwal:</strong> ${doc.scheduleDays} (${doc.startTime} - ${doc.endTime})</p>
        </div>
        ${statusBadge}
      </div>
    `;
    if (doc.isAvailableToday) {
      selectEl.innerHTML += `<option value="${doc._id}">${doc.name} (${doc.specialization})</option>`;
    }
  });

  loadPatientAppointments();
}

const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      doctorId: document.getElementById('doctorSelect').value,
      appointmentDate: document.getElementById('appointmentDate').value,
      timeSlot: document.getElementById('timeSlot').value,
      symptoms: document.getElementById('symptoms').value
    };

    const res = await fetch(`${API_URL}/appointments`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok) {
      showAlert(`${data.message} No. Antrean Anda: #${data.data.queueNumber} (Est. tunggu ${data.data.estimatedWaitMinutes} menit)`, 'success');
      bookingForm.reset();
      loadPatientAppointments();
    } else {
      showAlert(data.message, 'error');
    }
  });
}

async function loadPatientAppointments() {
  const tbody = document.getElementById('patientAppointmentsBody');
  if (!tbody) return;

  const res = await fetch(`${API_URL}/patient/appointments`, { headers: authHeaders() });
  const list = await res.json();

  tbody.innerHTML = list.length ? '' : '<tr><td colspan="7">Belum ada riwayat janji temu.</td></tr>';
  list.forEach(app => {
    const canCancel = app.status === 'Confirmed';
    tbody.innerHTML += `
      <tr>
        <td><strong>#${app.queueNumber}</strong></td>
        <td>${app.doctorId ? app.doctorId.name : '-'}</td>
        <td>${app.appointmentDate} | ${app.timeSlot}</td>
        <td>${canCancel ? app.estimatedWaitMinutes + ' mnt' : '-'}</td>
        <td><span class="badge badge-${app.status}">${app.status}</span></td>
        <td>${app.doctorNotes || '-'}</td>
        <td>${canCancel ? `<button class="btn btn-sm btn-danger" onclick="cancelPatientAppointment('${app._id}')">Batalkan</button>` : '-'}</td>
      </tr>
    `;
  });
}

async function cancelPatientAppointment(id) {
  const res = await fetch(`${API_URL}/patient/appointments/${id}/cancel`, {
    method: 'PATCH',
    headers: authHeaders()
  });
  const data = await res.json();
  showAlert(data.message, 'success');
  loadPatientAppointments();
}

// ==================== DOCTOR DASHBOARD LOGIC ====================
async function initDoctorDashboard() {
  const tbody = document.getElementById('doctorAppointmentsBody');
  if (!tbody) return;

  const user = getUser();
  if (!user || user.role !== 'doctor') {
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('navUserName').textContent = user.name;
  document.getElementById('welcomeHeading').textContent = `Selamat Bertugas, ${user.name}`;

  const profRes = await fetch(`${API_URL}/doctor/profile`, { headers: authHeaders() });
  const prof = await profRes.json();
  document.getElementById('docDays').value = prof.scheduleDays;
  document.getElementById('docStart').value = prof.startTime;
  document.getElementById('docEnd').value = prof.endTime;
  document.getElementById('docAvailable').value = prof.isAvailableToday.toString();

  const appRes = await fetch(`${API_URL}/doctor/appointments`, { headers: authHeaders() });
  const list = await appRes.json();

  tbody.innerHTML = list.length ? '' : '<tr><td colspan="7">Belum ada pasien yang mendaftar.</td></tr>';
  list.forEach(app => {
    tbody.innerHTML += `
      <tr>
        <td><strong>#${app.queueNumber}</strong></td>
        <td>${app.patientName}<br><small>${app.patientPhone}</small></td>
        <td>${app.appointmentDate} (${app.timeSlot})</td>
        <td>${app.symptoms || '-'}</td>
        <td><span class="badge badge-${app.status}">${app.status}</span></td>
        <td><input type="text" id="note-${app._id}" value="${app.doctorNotes || ''}" placeholder="Catatan medis..." style="padding:0.4rem; border:1px solid #cbd5e1; border-radius:6px;"></td>
        <td>
          <button class="btn btn-sm btn-warning" onclick="updateDoctorAppointment('${app._id}', 'In-Progress')">Periksa</button>
          <button class="btn btn-sm btn-success" onclick="updateDoctorAppointment('${app._id}', 'Completed')">Selesai</button>
        </td>
      </tr>
    `;
  });
}

const doctorScheduleForm = document.getElementById('doctorScheduleForm');
if (doctorScheduleForm) {
  doctorScheduleForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      scheduleDays: document.getElementById('docDays').value,
      startTime: document.getElementById('docStart').value,
      endTime: document.getElementById('docEnd').value,
      isAvailableToday: document.getElementById('docAvailable').value === 'true'
    };
    const res = await fetch(`${API_URL}/doctor/schedule`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    showAlert(data.message, 'success');
  });
}

async function updateDoctorAppointment(id, status) {
  const doctorNotes = document.getElementById(`note-${id}`).value;
  const res = await fetch(`${API_URL}/doctor/appointments/${id}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ status, doctorNotes })
  });
  const data = await res.json();
  showAlert(data.message, 'success');
  initDoctorDashboard();
}

// ==================== ADMIN DASHBOARD LOGIC ====================
async function initAdminDashboard() {
  const docBody = document.getElementById('adminDoctorsBody');
  const appBody = document.getElementById('adminAppointmentsBody');
  if (!docBody) return;

  const user = getUser();
  if (!user || user.role !== 'admin') {
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('navUserName').textContent = user.name;

  const docRes = await fetch(`${API_URL}/admin/doctors`, { headers: authHeaders() });
  const doctors = await docRes.json();

  document.getElementById('statTotalDoctors').textContent = doctors.length;
  document.getElementById('statPendingDoctors').textContent = doctors.filter(d => !d.isApproved).length;

  docBody.innerHTML = '';
  doctors.forEach(doc => {
    docBody.innerHTML += `
      <tr>
        <td><strong>${doc.name}</strong></td>
        <td>${doc.specialization}</td>
        <td>${doc.email}<br><small>${doc.phone}</small></td>
        <td>${doc.isApproved ? '<span class="badge badge-Completed">Disetujui</span>' : '<span class="badge badge-In-Progress">Menunggu Approval</span>'}</td>
        <td>
          ${!doc.isApproved 
            ? `<button class="btn btn-sm btn-success" onclick="toggleDoctorApproval('${doc._id}', true)">Setujui Dokter</button>`
            : `<button class="btn btn-sm btn-danger" onclick="toggleDoctorApproval('${doc._id}', false)">Nonaktifkan</button>`}
        </td>
      </tr>
    `;
  });

  const appRes = await fetch(`${API_URL}/admin/appointments`, { headers: authHeaders() });
  const appointments = await appRes.json();
  document.getElementById('statTotalAppointments').textContent = appointments.length;

  appBody.innerHTML = appointments.length ? '' : '<tr><td colspan="6">Belum ada data janji temu.</td></tr>';
  appointments.forEach(app => {
    appBody.innerHTML += `
      <tr>
        <td><strong>#${app.queueNumber}</strong></td>
        <td>${app.patientName} (${app.patientPhone})</td>
        <td>${app.doctorId ? app.doctorId.name : '-'}</td>
        <td>${app.appointmentDate} | ${app.timeSlot}</td>
        <td><span class="badge badge-${app.status}">${app.status}</span></td>
        <td>
          <button class="btn btn-sm btn-success" onclick="adminUpdateStatus('${app._id}', 'Completed')">Selesai</button>
          <button class="btn btn-sm btn-danger" onclick="adminUpdateStatus('${app._id}', 'Cancelled')">Batalkan</button>
        </td>
      </tr>
    `;
  });
}

async function toggleDoctorApproval(id, isApproved) {
  const res = await fetch(`${API_URL}/admin/doctors/${id}/approve`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ isApproved })
  });
  const data = await res.json();
  showAlert(data.message, 'success');
  initAdminDashboard();
}

async function adminUpdateStatus(id, status) {
  const res = await fetch(`${API_URL}/admin/appointments/${id}/status`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ status })
  });
  const data = await res.json();
  showAlert(data.message, 'success');
  initAdminDashboard();
}

document.addEventListener('DOMContentLoaded', () => {
  initPatientDashboard();
  initDoctorDashboard();
  initAdminDashboard();
});
