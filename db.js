// const mysql = require('mysql2');
// require('dotenv').config();

// const db = mysql.createConnection({
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME
// });


// db.connect((err) => {
//   if (err) {
//     console.error('MySQL connection failed:', err.stack);
//     return;
//   }
//   console.log('Connected to MySQL');
// });

// module.exports = db;

const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,     // database name
  process.env.DB_USER,     // username
  process.env.DB_PASSWORD, // password
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',      // because you're using MySQL
  }
);

module.exports = sequelize;