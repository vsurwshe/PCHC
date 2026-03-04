import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Palm Clinic Appointment Booking System API',
      version: '1.0.0',
      description: 'API documentation for the Palm Clinic Health Center Appointment Booking System',
      contact: {
        name: 'Palm Clinic Development Team',
        email: 'admin@palmclinic.com'
      },
      license: {
        name: 'ISC'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development Server'
      },
      {
        url: 'http://localhost:5001',
        description: 'Alternative Development Server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'JWT token for authentication'
        }
      },
      schemas: {
        AdminUser: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'Admin user ID'
            },
            username: {
              type: 'string',
              description: 'Admin username'
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp'
            }
          }
        },
        Appointment: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'Appointment ID'
            },
            full_name: {
              type: 'string',
              description: 'Patient full name'
            },
            mobile_number: {
              type: 'string',
              description: 'Patient mobile number'
            },
            identity_document: {
              type: 'string',
              description: 'Patient ID/Passport number'
            },
            address: {
              type: 'string',
              description: 'Patient address'
            },
            booking_date: {
              type: 'string',
              format: 'date',
              description: 'Appointment date (YYYY-MM-DD)'
            },
            time_slot: {
              type: 'string',
              description: 'Appointment time slot (e.g., 10:00 AM)'
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              description: 'Success status'
            },
            error: {
              type: 'string',
              description: 'Error message'
            },
            statusCode: {
              type: 'integer',
              description: 'HTTP status code'
            }
          }
        },
        Success: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              description: 'Success status'
            },
            message: {
              type: 'string',
              description: 'Success message'
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js', './controllers/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
