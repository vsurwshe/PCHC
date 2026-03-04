# Frontend Setup Guide

## Prerequisites
- Node.js v14 or higher
- npm or yarn
- A backend API running on `http://localhost:5000`

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

## 2. Configure Environment Variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env with your backend API URL (default should work if backend is running locally)
# Example:
# VITE_API_URL=http://localhost:5000/api
# VITE_ENV=development
```

### 3. Start the Development Server
```bash
npm run dev
```

The application will be running on `http://localhost:3000`

## Project Structure

```
frontend/src/
├── pages/                      # Page components
│   ├── LoginPage.jsx          # Login form
│   ├── DashboardPage.jsx      # Main dashboard
│   ├── AppointmentBookingPage.jsx    # Book appointment form
│   └── ViewAppointmentsPage.jsx      # View appointments
├── shared-components/         # Reusable UI components (no business logic)
│   ├── InputField.jsx         # Text input component
│   ├── Button.jsx             # Button component with variants
│   ├── RadioButton.jsx        # Radio button component
│   └── SelectField.jsx        # Dropdown select component
├── services/                  # API integration
│   └── api.js                # API service functions
├── context/                   # React Context
│   └── AuthContext.jsx       # Authentication context & provider
├── utils/                     # Helper functions
│   ├── ProtectedRoute.jsx    # Protected route component
│   └── validation.js          # Validation utilities
├── App.jsx                    # Main app component with routing
├── main.jsx                   # React entry point
└── index.css                  # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features

### Authentication
- Login with username and password
- JWT token-based authentication
- Automatic token storage in localStorage
- Protected routes for authenticated users

### Pages

#### Login Page (`/`)
- Admin login form
- Error handling
- Redirects to dashboard on successful login

#### Dashboard (`/dashboard`)
- Welcome message with admin username
- Quick links to book appointments and view appointments
- Logout functionality

#### Book Appointment (`/book-appointment`)
- Appointment booking form with fields:
  - Full Name (required)
  - Mobile Number (required)
  - Identity Document (optional)
  - Address (optional)
  - Booking Date (required, future dates only)
  - Time Slot (required, 12 pre-defined slots)
- Form validation
- Error and success notifications
- Prevents duplicate time slot booking

#### View Appointments (`/view-appointments`)
- View all appointments
- View today's appointments
- Filter appointments by date
- Display in table format with:
  - Patient Name
  - Phone Number
  - Appointment Date
  - Time Slot
  - ID Document

## Shared Components

All components are reusable and do not contain business logic.

### InputField
```jsx
<InputField
  label="Field Label"
  type="text"
  placeholder="Enter value"
  value={value}
  onChange={handleChange}
  error={errorMessage}
  required={true}
/>
```

### Button
```jsx
<Button
  variant="primary" // primary, secondary, danger, success
  onClick={handleClick}
  loading={false}
  disabled={false}
>
  Click Me
</Button>
```

### RadioButton
```jsx
<RadioButton
  label="Option Label"
  name="group_name"
  value="option_value"
  checked={isChecked}
  onChange={handleChange}
/>
```

### SelectField
```jsx
<SelectField
  label="Select Option"
  name="field_name"
  value={value}
  onChange={handleChange}
  options={[
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' }
  ]}
  required={true}
/>
```

## API Services

### Authentication Service
```javascript
import { authService } from './services/api';

// Login
const response = await authService.login(username, password);

// Register (for initial setup)
const response = await authService.register(username, password);

// Logout
authService.logout();

// Check authentication status
const isAuth = authService.isAuthenticated();
```

### Appointment Service
```javascript
import { appointmentService } from './services/api';

// Create appointment
const response = await appointmentService.createAppointment({
  fullName: 'John Doe',
  mobileNumber: '0771234567',
  identityDocument: '123456',
  address: '123 Main St',
  bookingDate: '2026-03-10',
  timeSlot: '10:00 AM'
});

// Get all appointments
const response = await appointmentService.getAllAppointments();

// Get today's appointments
const response = await appointmentService.getTodayAppointments();

// Get appointments by date
const response = await appointmentService.getAppointmentsByDate('2026-03-10');
```

## Context & Hooks

### useAuth Hook
```javascript
import { useAuth } from './context/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth();
  
  // user: current user object
  // login(userData, token): sets user and token
  // logout(): clears user and token
  // isAuthenticated(): returns boolean
}
```

## Styling

- Common color scheme with gradients
- Responsive design for mobile and desktop
- Component-specific CSS files
- Global styles in index.css

### Color Palette
- Primary: `#3498db` (Blue)
- Secondary: `#95a5a6` (Gray)
- Success: `#27ae60` (Green)
- Danger: `#e74c3c` (Red)
- Background: `#f5f5f5` (Light Gray)

## Troubleshooting

### API Connection Error
- Ensure backend is running on `http://localhost:5000`
- Check VITE_API_URL in .env file
- Verify network connectivity

### Login Fails
- Check username and password
- Ensure backend is up and running
- Clear browser cache and try again

### Routes Not Working
- Make sure React Router is installed (`npm install react-router-dom`)
- Verify all Route components are properly defined in App.jsx

### Styling Issues
- Check if CSS files are properly imported
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Rebuild the application

## Performance Tips

- Use lazy loading for components if needed
- Minimize re-renders with proper state management
- Cache API responses where applicable
- Optimize images and assets

## Security Considerations

- Tokens are stored in localStorage (consider using httpOnly cookies for production)
- Always validate input on the frontend
- Never expose sensitive data in the frontend code
- Use HTTPS in production

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
