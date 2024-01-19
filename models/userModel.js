const { Sequelize, DataTypes } = require('sequelize');
const sequelize  = require('../database');

const User = sequelize.define('User', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    mobile: {
        type: DataTypes.NUMBER,
        allowNull: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
});

// sequelize.sync()
//     .then(() => {
//         console.log('Database and table created!');
//     })
//     .catch((err) => {
//         console.error('Error syncing database:', err);
//     });

module.exports = User;