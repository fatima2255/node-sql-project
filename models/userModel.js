const { DataTypes } = require('sequelize');
const Sequelize = require('../db'); // Import the Sequelize instance

const User = Sequelize.define('User', {
    // Define attributes
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    fname: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    lname: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    contact: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            isNumeric: true,
            len: [10, 15] // Assuming contact number is between 10 to 15 digits
        }
    }
},

    {
        tableName: 'users',
        timestamps: true, // adds createdAt and updatedAt
    });

module.exports = User;