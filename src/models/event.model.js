import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Event = sequelize.define('Event', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  start_time: {
    type: DataTypes.TIME,
  },
  end_time: {
    type: DataTypes.TIME,
  },
  location: {
    type: DataTypes.STRING,
  },
  area: {
    type: DataTypes.STRING, // e.g. “Sports Schools”, “Mass Events”, etc.
  },
  coordinator: {
    type: DataTypes.STRING,
  },
}, {
  tableName: 'events',
  timestamps: true,
});

export default Event;
