import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../shared-components';
import './DashboardPage.css';

function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <h1>Palm Clinic</h1>
            <p>Appointment Booking System</p>
          </div>
          <div className="navbar-user">
            {user && <span className="username">Welcome, {user.username}</span>}
            <Button variant="danger" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-icon">📋</div>
            <h2>Book Appointment</h2>
            <p>Schedule a new appointment for a patient</p>
            <Button
              variant="primary"
              onClick={() => navigate('/book-appointment')}
              className="card-button"
            >
              Book Now
            </Button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">👥</div>
            <h2>View Appointments</h2>
            <p>View all scheduled appointments</p>
            <Button
              variant="primary"
              onClick={() => navigate('/view-appointments')}
              className="card-button"
            >
              View All
            </Button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">📅</div>
            <h2>Today's Appointments</h2>
            <p>View today's appointment schedule</p>
            <Button
              variant="primary"
              onClick={() => navigate('/view-appointments')}
              className="card-button"
            >
              View Today
            </Button>
          </div>
        </div>
      </div>

      <footer className="dashboard-footer">
        <p>&copy; 2026 Palm Clinic Health Center. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default DashboardPage;
