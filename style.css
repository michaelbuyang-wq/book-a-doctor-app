@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

:root {
  --primary: #0ea5e9;
  --primary-dark: #0284c7;
  --teal: #14b8a6;
  --teal-dark: #0f766e;
  --navy: #0f172a;
  --slate: #334155;
  --muted: #64748b;
  --bg: #f0f4f8;
  --surface: #ffffff;
  --border: #e2e8f0;
  --success: #10b981;
  --warning: #f59e0b;
  --danger: #ef4444;
  --shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.04);
  --shadow-md: 0 10px 25px -5px rgba(15, 23, 42, 0.08);
  --shadow-lg: 0 20px 40px -10px rgba(2, 132, 199, 0.18);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
}

body {
  background-color: var(--bg);
  color: var(--navy);
  line-height: 1.6;
  min-height: 100vh;
}

/* ==================== UNIFIED LOGIN SPLIT SCREEN ==================== */
.login-body {
  background: linear-gradient(135deg, #e0f2fe 0%, #ccfbf1 50%, #f0f9ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.login-shell {
  width: 100%;
  max-width: 1080px;
  min-height: 640px;
  background: var(--surface);
  border-radius: 24px;
  box-shadow: var(--shadow-lg);
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.8);
}

@media (max-width: 900px) {
  .login-shell {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
  .login-hero {
    display: none;
  }
}

/* Left Branding Panel */
.login-hero {
  background: linear-gradient(155deg, #0369a1 0%, #0d9488 100%);
  color: white;
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.login-hero::before {
  content: '';
  position: absolute;
  width: 320px;
  height: 320px;
  background: radial-gradient(circle, rgba(255,255,255,0.16) 0%, transparent 70%);
  top: -80px;
  right: -80px;
  border-radius: 50%;
}

.login-hero::after {
  content: '';
  position: absolute;
  width: 260px;
  height: 260px;
  background: radial-gradient(circle, rgba(20,184,166,0.35) 0%, transparent 70%);
  bottom: -60px;
  left: -60px;
  border-radius: 50%;
}

.logo-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  z-index: 1;
}

.logo-icon {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: 800;
  border: 1px solid rgba(255,255,255,0.3);
}

.logo-badge span {
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: -0.5px;
}

.hero-content {
  z-index: 1;
  margin: 2rem 0;
}

.hero-content h2 {
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.25;
  margin-bottom: 1rem;
}

.hero-content p {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.88);
  margin-bottom: 2rem;
}

.role-pills {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.role-pill {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.85rem 1rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.role-pill-icon {
  font-size: 1.3rem;
  background: rgba(255,255,255,0.2);
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.role-pill h4 {
  font-size: 0.92rem;
  font-weight: 700;
}

.role-pill p {
  font-size: 0.8rem;
  margin: 0;
  color: rgba(255,255,255,0.8);
}

.hero-footer {
  font-size: 0.8rem;
  color: rgba(255,255,255,0.75);
  z-index: 1;
}

/* Right Auth Form Panel */
.login-form-panel {
  padding: 2.8rem 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.mobile-brand {
  display: none;
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--primary-dark);
  margin-bottom: 1rem;
}

@media (max-width: 900px) {
  .mobile-brand { display: block; }
  .login-form-panel { padding: 2rem; }
}

.auth-header h3 {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--navy);
}

.auth-header p {
  font-size: 0.9rem;
  color: var(--muted);
  margin-bottom: 1.5rem;
}

.auth-tabs {
  display: flex;
  background: #f1f5f9;
  padding: 0.3rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
}

.auth-tab {
  flex: 1;
  padding: 0.55rem;
  border: none;
  background: transparent;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--muted);
  border-radius: 9px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.auth-tab.active {
  background: var(--surface);
  color: var(--primary-dark);
  box-shadow: 0 2px 6px rgba(0,0,0,0.06);
}

/* Quick Demo Fill Buttons */
.quick-demo {
  margin-top: 1.4rem;
  padding-top: 1.2rem;
  border-top: 1px dashed var(--border);
}

.quick-demo span {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--muted);
  margin-bottom: 0.6rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.demo-btns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}

.demo-chip {
  background: #f8fafc;
  border: 1px solid var(--border);
  padding: 0.5rem 0.4rem;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--slate);
  cursor: pointer;
  transition: 0.2s;
  text-align: center;
}

.demo-chip:hover {
  border-color: var(--primary);
  background: #e0f2fe;
  color: var(--primary-dark);
}

/* ==================== DASHBOARD NAVBAR & LAYOUT ==================== */
.navbar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 0.85rem 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 50;
  box-shadow: var(--shadow-sm);
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.nav-logo {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, var(--primary), var(--teal));
  color: white;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.1rem;
}

.nav-brand h1 {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--navy);
}

.role-tag {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.2rem 0.65rem;
  border-radius: 99px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.role-patient { background: #e0f2fe; color: #0369a1; }
.role-doctor { background: #ccfbf1; color: #0f766e; }
.role-admin { background: #fef3c7; color: #b45309; }

.nav-user {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.nav-user span {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--slate);
}

.btn-logout {
  background: #fee2e2;
  color: #dc2626;
  border: none;
  padding: 0.45rem 0.95rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: 0.2s;
}

.btn-logout:hover {
  background: #fecaca;
}

/* Dashboard Hero Banner */
.dash-banner {
  background: linear-gradient(135deg, #0369a1 0%, #0d9488 100%);
  color: white;
  border-radius: 16px;
  padding: 1.8rem 2rem;
  margin-bottom: 1.8rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: var(--shadow-md);
}

.dash-banner h2 {
  font-size: 1.45rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.dash-banner p {
  font-size: 0.9rem;
  opacity: 0.9;
}

.container {
  max-width: 1220px;
  margin: 1.8rem auto;
  padding: 0 1.5rem;
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.6rem;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.3rem;
  margin-bottom: 1.6rem;
}

@media (max-width: 850px) {
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
  .dash-banner { flex-direction: column; align-items: flex-start; gap: 1rem; }
}

/* Cards & Stats */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 1.6rem;
  box-shadow: var(--shadow-sm);
  margin-bottom: 1.6rem;
}

.card-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 1.2rem;
  padding-bottom: 0.7rem;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 1.4rem;
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #e0f2fe;
  color: var(--primary-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: 700;
}

.stat-card h3 {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--navy);
  line-height: 1.2;
}

.stat-card p {
  font-size: 0.85rem;
  color: var(--muted);
  font-weight: 500;
}

/* Forms & Buttons */
.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--slate);
  margin-bottom: 0.35rem;
}

.form-group input, .form-group select, .form-group textarea {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  font-size: 0.92rem;
  color: var(--navy);
  background: #f8fafc;
  transition: all 0.2s;
}

.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  outline: none;
  border-color: var(--primary);
  background: var(--surface);
  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.15);
}

.btn {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: white;
  border: none;
  padding: 0.75rem 1.3rem;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
  font-size: 0.92rem;
  transition: transform 0.15s, box-shadow 0.2s;
}

.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 15px rgba(2, 132, 199, 0.25);
}

.btn-block { width: 100%; }
.btn-sm { padding: 0.4rem 0.75rem; font-size: 0.8rem; border-radius: 8px; }
.btn-success { background: var(--success); }
.btn-warning { background: var(--warning); }
.btn-danger { background: var(--danger); }

/* Doctor Cards in Patient Portal */
.doctor-card {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.1rem;
  margin-bottom: 0.9rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: 0.2s;
  background: #fafcff;
}

.doctor-card:hover {
  border-color: var(--primary);
  box-shadow: var(--shadow-sm);
}

.doctor-card h4 {
  font-size: 1rem;
  font-weight: 700;
  color: var(--navy);
}

.doctor-card p {
  font-size: 0.84rem;
  color: var(--muted);
  margin-top: 0.15rem;
}

/* Tables */
.table-wrap { overflow-x: auto; }
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

th, td {
  padding: 0.85rem 0.75rem;
  text-align: left;
  border-bottom: 1px solid var(--border);
}

th {
  background: #f8fafc;
  font-weight: 700;
  color: var(--slate);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

/* Badges */
.badge {
  padding: 0.28rem 0.7rem;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 700;
  color: white;
  display: inline-block;
}
.badge-Confirmed { background: var(--primary); }
.badge-In-Progress { background: var(--warning); }
.badge-Completed { background: var(--success); }
.badge-Cancelled { background: var(--danger); }

/* Alert Notification */
.alert {
  padding: 0.9rem 1.1rem;
  border-radius: 10px;
  margin-bottom: 1.2rem;
  display: none;
  font-size: 0.9rem;
  font-weight: 600;
}
.alert-success { background: #dcfce7; color: #166534; border: 1px solid #86efac; }
.alert-error { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }
