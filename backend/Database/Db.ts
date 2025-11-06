import mongoose from 'mongoose';
import 'dotenv/config';

const mongodb_uri=process.env.MONGODB_URI;
const db=process.env.DB;

const mongodb = async function () {
  try {
    await mongoose.connect(`${mongodb_uri}/${db}`);
    console.log('connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

export default mongodb;
