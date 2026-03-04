import express from 'express';
import AppointmentController from '../controllers/appointmentController.js';
import { authenticateToken } from '../middleware/authenticateToken.js';

const router = express.Router();

/**
 * @swagger
 * /api/appointments:
 *   post:
 *     summary: Create New Appointment
 *     description: Book a new appointment for a patient
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - full_name
 *               - mobile_number
 *               - identity_document
 *               - address
 *               - booking_date
 *               - time_slot
 *             properties:
 *               full_name:
 *                 type: string
 *                 example: John Doe
 *               mobile_number:
 *                 type: string
 *                 example: "9876543210"
 *               identity_document:
 *                 type: string
 *                 example: "12345ABCDE"
 *               address:
 *                 type: string
 *                 example: "123 Main Street"
 *               booking_date:
 *                 type: string
 *                 format: date
 *                 example: "2024-02-15"
 *               time_slot:
 *                 type: string
 *                 example: "09:00AM"
 *                 description: One of the available time slots
 *     responses:
 *       201:
 *         description: Appointment created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *       400:
 *         description: Invalid input or time slot unavailable
 *       401:
 *         description: Unauthorized - Token required
 */
// POST /api/appointments - Create appointment (Protected)
router.post('/', authenticateToken, AppointmentController.createAppointment);

/**
 * @swagger
 * /api/appointments/today:
 *   get:
 *     summary: Get Today's Appointments
 *     description: Retrieve all appointments scheduled for today
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Today's appointments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Appointment'
 *       401:
 *         description: Unauthorized - Token required
 */
// GET /api/appointments/today - Get today's appointments (Protected)
router.get('/today', authenticateToken, AppointmentController.getTodayAppointments);

/**
 * @swagger
 * /api/appointments/date:
 *   get:
 *     summary: Get Appointments by Date
 *     description: Retrieve appointments for a specific date
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *         description: Date in YYYY-MM-DD format
 *         example: "2024-02-15"
 *     responses:
 *       200:
 *         description: Appointments for the specified date retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Appointment'
 *       400:
 *         description: Invalid date format
 *       401:
 *         description: Unauthorized - Token required
 */
// GET /api/appointments/date - Get appointments by date (Protected)
router.get('/date', authenticateToken, AppointmentController.getAppointmentsByDate);

/**
 * @swagger
 * /api/appointments:
 *   get:
 *     summary: Get All Appointments
 *     description: Retrieve all appointments with optional filtering
 *     tags:
 *       - Appointments
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Appointments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Appointment'
 *       401:
 *         description: Unauthorized - Token required
 */
// GET /api/appointments - Get all appointments (Protected)
router.get('/', authenticateToken, AppointmentController.getAllAppointments);

export default router;

