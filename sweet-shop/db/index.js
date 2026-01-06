// database.js
// This file lets the app talk to a MySQL database.

// 1. Import the mysql library. This helps Node.js talk to MySQL.
const mysql = require('mysql/promise');

// 2. Create a "pool" of database connections.
// A pool saves time by keeping open connections that can be reused.
const pool = mysql.createPool({
  host: 'localhost',       // Where your database lives ('localhost' = this computer)
  user: 'root',            // The username you use to log in to MySQL
  password: 'root',        // The password for that MySQL user
  database: 'G00YYYYYY',   // My ATU Student ID 
  waitForConnections: true,// Waits for a free connection before any new database request
  connectionLimit: 10,     // Allows up to 10 people/programs to use the database at the same time
});

// 3. Export the pool so other files can use the database too
module.exports = pool;
