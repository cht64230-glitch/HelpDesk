import dotenv from 'dotenv';
dotenv.config();

import connectDB from './DAL/config/db.js';

const startServer = async () => {
    await connectDB();
};

startServer();