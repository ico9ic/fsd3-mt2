const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined in environment variables');
  }

  const conn = await mongoose.connect(mongoUri, {
    dbName: 'CampusComplaintDB',
  });

  console.log(`MongoDB connected: ${conn.connection.host} (DB: ${conn.connection.name})`);
};

module.exports = connectDB;
