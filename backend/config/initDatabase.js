import { pool } from './database.js';

async function createTables() {
  const connection = await pool.getConnection();
  
  try {
    // Create admin_users table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        username VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ admin_users table created');

    // Create appointments table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS appointments (
        id INT PRIMARY KEY AUTO_INCREMENT,
        full_name VARCHAR(150) NOT NULL,
        mobile_number VARCHAR(20) NOT NULL,
        identity_document VARCHAR(100),
        address TEXT,
        booking_date DATE NOT NULL,
        time_slot VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_booking (booking_date, time_slot)
      )
    `);
    console.log('✓ appointments table created');

    connection.release();
    return true;
  } catch (error) {
    console.error('Error creating tables:', error);
    connection.release();
    throw error;
  }
}

export { createTables };
