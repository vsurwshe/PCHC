import { pool } from '../config/database.js';

const Appointment = {
  // Create new appointment
  async create(appointmentData) {
    const { fullName, mobileNumber, identityDocument, address, bookingDate, timeSlot } = appointmentData;
    
    try {
      const [result] = await pool.execute(
        'INSERT INTO appointments (full_name, mobile_number, identity_document, address, booking_date, time_slot) VALUES (?, ?, ?, ?, ?, ?)',
        [fullName, mobileNumber, identityDocument, address, bookingDate, timeSlot]
      );
      return result.insertId;
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('Time slot already booked for this date');
      }
      throw error;
    }
  },

  // Get appointments for today
  async getTodayAppointments() {
    const [rows] = await pool.execute(
      'SELECT * FROM appointments WHERE booking_date = CURDATE() ORDER BY time_slot ASC'
    );
    return rows;
  },

  // Get appointments by specific date
  async getAppointmentsByDate(date) {
    const [rows] = await pool.execute(
      'SELECT * FROM appointments WHERE booking_date = ? ORDER BY time_slot ASC',
      [date]
    );
    return rows;
  },

  // Check if time slot is available
  async isTimeSlotAvailable(bookingDate, timeSlot) {
    const [rows] = await pool.execute(
      'SELECT id FROM appointments WHERE booking_date = ? AND time_slot = ?',
      [bookingDate, timeSlot]
    );
    return rows.length === 0;
  },

  // Get all appointments
  async getAll() {
    const [rows] = await pool.execute(
      'SELECT * FROM appointments ORDER BY booking_date DESC, time_slot ASC'
    );
    return rows;
  }
};

export default Appointment;
