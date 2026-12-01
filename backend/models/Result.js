
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Student = require('./Student');

const Result = sequelize.define(
  'Result',
  {
    // Unique result ID
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    // Student reference
    studentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Student,
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },

    // Personality dimension scores (1-5)

    analytical: {
      type: DataTypes.DECIMAL(4, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 1,
        max: 5,
      },
    },

    creative: {
      type: DataTypes.DECIMAL(4, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 1,
        max: 5,
      },
    },

    social: {
      type: DataTypes.DECIMAL(4, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 1,
        max: 5,
      },
    },

    practical: {
      type: DataTypes.DECIMAL(4, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 1,
        max: 5,
      },
    },

    business: {
      type: DataTypes.DECIMAL(4, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 1,
        max: 5,
      },
    },

    // Primary personality profile
    personality: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: 'results',
    timestamps: true,
  }
);

// Associations
Result.belongsTo(Student, {
  foreignKey: 'studentId',
  as: 'student',
});

Student.hasMany(Result, {
  foreignKey: 'studentId',
  as: 'results',
});

module.exports = Result;
