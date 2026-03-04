import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import authRoutes from './routes/authRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import { initializeDatabase } from './config/database.js';
import { createTables } from './config/initDatabase.js';
import swaggerSpec from './config/swagger.js';
import { errorHandler } from './utils/errorHandler.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);

// Swagger API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }',
  customSiteTitle: 'Palm Clinic API Documentation'
}));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK',
    message: 'Backend is running',
    timestamp: new Date().toISOString(),
    docs: 'Visit http://localhost:5000/api-docs for API documentation'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Initialize server
async function startServer() {
  try {
    // Initialize database connection
    await initializeDatabase();

    // Create tables if they don't exist
    await createTables();

    console.log('✓ Database initialized successfully');
  } catch (error) {
    console.warn('⚠ Warning: Could not initialize database:', error.message);
    console.warn('The server will start without database connectivity.');
    console.warn('Ensure MySQL is running and properly configured before using the API.\n');
  }

  // Start server regardless of database status
  app.listen(PORT, () => {
    console.log(`\n════════════════════════════════════════`);
    console.log(`✓ Server running on http://localhost:${PORT}`);
    console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`✓ API Documentation: http://localhost:${PORT}/api-docs`);
    console.log(`════════════════════════════════════════\n`);
  });
}

startServer();
