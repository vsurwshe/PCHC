import { useState, useEffect } from 'react';
import { Button, InputField } from '../shared-components';
import { appointmentService } from '../services/api';
import './ViewAppointmentsPage.css';

function ViewAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    setError('');

    try {
      let response;

      if (activeTab === 'today') {
        response = await appointmentService.getTodayAppointments();
      } else if (activeTab === 'byDate' && filterDate) {
        response = await appointmentService.getAppointmentsByDate(filterDate);
      } else {
        response = await appointmentService.getAllAppointments();
      }

      setAppointments(response.appointments || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setFilterDate('');
  };

  const handleDateFilter = async () => {
    if (!filterDate) {
      setError('Please select a date');
      return;
    }
    await fetchAppointments();
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="view-appointments">
      <div className="appointments-container">
        <div className="appointments-card">
          <h1>View Appointments</h1>

          <div className="tabs">
            <button
              className={`tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => handleTabChange('all')}
            >
              All Appointments
            </button>
            <button
              className={`tab ${activeTab === 'today' ? 'active' : ''}`}
              onClick={() => handleTabChange('today')}
            >
              Today's Appointments
            </button>
            <button
              className={`tab ${activeTab === 'byDate' ? 'active' : ''}`}
              onClick={() => handleTabChange('byDate')}
            >
              Filter by Date
            </button>
          </div>

          {activeTab === 'byDate' && (
            <div className="date-filter">
              <InputField
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                placeholder="Select date"
                min={today}
              />
              <Button variant="primary" onClick={handleDateFilter}>
                Filter
              </Button>
            </div>
          )}

          {error && <div className="alert alert-error">{error}</div>}

          {loading && <div className="loading">Loading appointments...</div>}

          {!loading && appointments.length === 0 && (
            <div className="no-data">
              <p>No appointments found</p>
            </div>
          )}

          {!loading && appointments.length > 0 && (
            <div className="appointments-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone Number</th>
                    <th>Date</th>
                    <th>Time Slot</th>
                    <th>ID Document</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td>{appointment.full_name}</td>
                      <td>{appointment.mobile_number}</td>
                      <td>{appointment.booking_date}</td>
                      <td>{appointment.time_slot}</td>
                      <td>{appointment.identity_document || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="appointments-count">
            Total appointments: <strong>{appointments.length}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ViewAppointmentsPage;
