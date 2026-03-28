import mongoose from 'mongoose';
import { env } from './env.js';

export const connectDb = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...');
    console.log('🧭 MONGO_URI:', env.MONGO_URI);

    await mongoose.connect(env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });

    console.log('📦 MongoDB connected');

    mongoose.connection.on('connected', () => {
      console.log('✅ Mongoose connection established');
    });

    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB error:', err.message);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️ MongoDB disconnected');
    });
  } catch (error) {
    console.error('❌ DB connection failed:', error.message);
    throw error;
  }
};