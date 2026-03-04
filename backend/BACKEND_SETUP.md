# Backend Setup Guide

## Prerequisites
- Node.js v14 or higher
- MySQL server running
- npm or yarn

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env with your database credentials
# Example:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=yourpassword
# DB_NAME=palm_clinic
# JWT_SECRET=your-secret-key
```

### 3. Create Database
```sql
CREATE DATABASE palm_clinic;
```

### 4. Start the Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will be running on `http://localhost:5000`

## Database Initialization
The server automatically creates the required tables on startup:
- `admin_users` - For admin authentication
- `appointments` - For storing patient appointments

## API Endpoints

### Authentication
- **POST** `/api/auth/login` - Admin login
- **POST** `/api/auth/register` - Register new admin (initial setup)

### Appointments (All require Authentication)
- **POST** `/api/appointments` - Create appointment
- **GET** `/api/appointments` - Get all appointments
- **GET** `/api/appointments/today` - Get today's appointments
- **GET** `/api/appointments/date?date=YYYY-MM-DD` - Get appointments by date

## Authentication
All appointment endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Project Structure
```
backend/
├── config/                 # Database configuration
│   ├── database.js        # MySQL connection pool
│   └── initDatabase.js    # Create tables
├── controllers/           # Business logic
│   ├── authController.js
│   └── appointmentController.js
├── models/               # Database models
│   ├── AdminUser.js
│   └── Appointment.js
├── routes/              # API endpoints
│   ├── authRoutes.js
│   └── appointmentRoutes.js
├── middleware/          # Express middleware
│   └── authenticateToken.js
├── utils/              # Helper functions
│   ├── jwt.js
│   ├── password.js
│   └── errorHandler.js
├── server.js           # Main server file
├── package.json
└── .env.example
```

## Testing with Postman

### 1. Register Admin User
**POST** `http://localhost:5000/api/auth/register`
```json
{
  "username": "admin",
  "password": "password123"
}
```

### 2. Login
**POST** `http://localhost:5000/api/auth/login`
```json
{
  "username": "admin",
  "password": "password123"
}
```
Response will include a JWT token.

### 3. Create Appointment
**POST** `http://localhost:5000/api/appointments`
Headers: `Authorization: Bearer <token>`
```json
{
  "fullName": "John Doe",
  "mobileNumber": "0771234567",
  "identityDocument": "123456789",
  "address": "123 Main St, City",
  "bookingDate": "2026-03-10",
  "timeSlot": "10:00 AM"
}
```

### 4. Get Today's Appointments
**GET** `http://localhost:5000/api/appointments/today`
Headers: `Authorization: Bearer <token>`

### 5. Get Appointments by Date
**GET** `http://localhost:5000/api/appointments/date?date=2026-03-10`
Headers: `Authorization: Bearer <token>`

## Error Handling
All endpoints return consistent error responses:
```json
{
  "success": false,
  "error": "Error message"
}
```

## Security Features
- JWT token-based authentication
- Password hashing with bcryptjs (10 rounds)
- SQL injection prevention with prepared statements
- CORS support for frontend integration
- Duplicate time slot prevention with unique constraints

## Troubleshooting

### Database Connection Error
- Check if MySQL is running
- Verify DB_HOST, DB_USER, DB_PASSWORD in .env
- Ensure the database exists

### Port Already in Use
- Change PORT in .env file
- Or kill the process using the port

### JWT Token Errors
- Ensure token is included in Authorization header with "Bearer " prefix
- Check if token has expired
- Regenerate token by logging in again
