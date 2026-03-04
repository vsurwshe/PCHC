import Appointment from '../models/Appointment.js';
import { AppError } from '../utils/errorHandler.js';

const AppointmentController = {
  // Create new appointment
  async createAppointment(req, res) {
    try {
      const { fullName, mobileNumber, identityDocument, address, bookingDate, timeSlot } = req.body;

      if (!fullName || !mobileNumber || !bookingDate || !timeSlot) {
        throw new AppError('All required fields must be provided', 400);
      }

      // Validate date format (YYYY-MM-DD)
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(bookingDate)) {
        throw new AppError('Invalid date format. Use YYYY-MM-DD', 400);
      }

      // Check if date is not in the past
      const appointmentDate = new Date(bookingDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (appointmentDate < today) {
        throw new AppError('Cannot book appointment for past dates', 400);
      }

      // Check if time slot is available
      const isAvailable = await Appointment.isTimeSlotAvailable(bookingDate, timeSlot);
      if (!isAvailable) {
        throw new AppError('Time slot is not available', 409);
      }

      const appointmentId = await Appointment.create({
        fullName,
        mobileNumber,
        identityDocument,
        address,
        bookingDate,
        timeSlot
      });

      res.status(201).json({
        success: true,
        message: 'Appointment created successfully',
        appointmentId,
        appointment: {
          id: appointmentId,
          fullName,
          mobileNumber,
          bookingDate,
          timeSlot
        }
      });
    } catch (error) {
      const statusCode = error.statusCode || 500;
      res.status(statusCode).json({
        success: false,
        error: error.message
      });
    }
  },

  // Get today's appointments
  async getTodayAppointments(req, res) {
    try {
      const appointments = await Appointment.getTodayAppointments();

      res.json({
        success: true,
        count: appointments.length,
        appointments
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  },

  // Get appointments by date
  async getAppointmentsByDate(req, res) {
    try {
      const { date } = req.query;

      if (!date) {
        throw new AppError('Date parameter is required', 400);
      }

      // Validate date format
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(date)) {
        throw new AppError('Invalid date format. Use YYYY-MM-DD', 400);
      }

      const appointments = await Appointment.getAppointmentsByDate(date);

      res.json({
        success: true,
        count: appointments.length,
        date,
        appointments
      });
    } catch (error) {
      const statusCode = error.statusCode || 500;
      res.status(statusCode).json({
        success: false,
        error: error.message
      });
    }
  },

  // Get all appointments
  async getAllAppointments(req, res) {
    try {
      const appointments = await Appointment.getAll();

      res.json({
        success: true,
        count: appointments.length,
        appointments
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
};

export default AppointmentController;
