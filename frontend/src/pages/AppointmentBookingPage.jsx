import { useState } from 'react';
import { InputField, Button, SelectField } from '../shared-components';
import { appointmentService } from '../services/api';
import './AppointmentBookingPage.css';

function AppointmentBookingPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    identityDocument: '',
    address: '',
    bookingDate: '',
    timeSlot: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const timeSlotOptions = [
    { value: '09:00 AM', label: '09:00 AM' },
    { value: '09:30 AM', label: '09:30 AM' },
    { value: '10:00 AM', label: '10:00 AM' },
    { value: '10:30 AM', label: '10:30 AM' },
    { value: '11:00 AM', label: '11:00 AM' },
    { value: '11:30 AM', label: '11:30 AM' },
    { value: '02:00 PM', label: '02:00 PM' },
    { value: '02:30 PM', label: '02:30 PM' },
    { value: '03:00 PM', label: '03:00 PM' },
    { value: '03:30 PM', label: '03:30 PM' },
    { value: '04:00 PM', label: '04:00 PM' },
    { value: '04:30 PM', label: '04:30 PM' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validation
      if (!formData.fullName || !formData.mobileNumber || !formData.bookingDate || !formData.timeSlot) {
        setError('All required fields must be filled');
        setLoading(false);
        return;
      }

      const phoneRegex = /^[0-9]{10,}$/;
      if (!phoneRegex.test(formData.mobileNumber.replace(/\D/g, ''))) {
        setError('Please enter a valid phone number');
        setLoading(false);
        return;
      }

      const response = await appointmentService.createAppointment(formData);

      if (response.success) {
        setSuccess('Appointment booked successfully!');
        setFormData({
          fullName: '',
          mobileNumber: '',
          identityDocument: '',
          address: '',
          bookingDate: '',
          timeSlot: ''
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="appointment-booking">
      <div className="booking-container">
        <div className="booking-card">
          <h1>Book an Appointment</h1>
          <p className="subtitle">Fill in the form below to book your appointment</p>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit} className="booking-form">
            <InputField
              label="Full Name"
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleInputChange}
              required
            />

            <InputField
              label="Mobile Number"
              type="tel"
              name="mobileNumber"
              placeholder="Enter your phone number"
              value={formData.mobileNumber}
              onChange={handleInputChange}
              required
            />

            <InputField
              label="Identity Document"
              type="text"
              name="identityDocument"
              placeholder="Enter your ID/Passport number"
              value={formData.identityDocument}
              onChange={handleInputChange}
            />

            <InputField
              label="Address"
              type="text"
              name="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleInputChange}
            />

            <InputField
              label="Booking Date"
              type="date"
              name="bookingDate"
              value={formData.bookingDate}
              onChange={handleInputChange}
              required
              min={today}
            />

            <SelectField
              label="Time Slot"
              name="timeSlot"
              value={formData.timeSlot}
              onChange={handleInputChange}
              options={timeSlotOptions}
              required
            />

            <Button
              type="submit"
              variant="success"
              loading={loading}
              className="submit-button"
            >
              {loading ? 'Booking...' : 'Book Appointment'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AppointmentBookingPage;
