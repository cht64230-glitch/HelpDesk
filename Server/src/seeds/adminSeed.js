import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../DAL/config/db.js';
import User from '../DAL/models/userModel.js';
import * as userService from '../BL/services/userService.js';
import { createUserSchema } from '../API/validators/userValidator.js';
import { ROLES } from '../shared/constants/roles.js';

async function seedAdmin() {
    const { error, value } = createUserSchema.validate({
        name: process.env.ADMIN_NAME,
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        role: ROLES.ADMIN
    });

    if (error) {
        console.error('Check ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD in .env:', error.details[0].message);
        process.exitCode = 1;
        return;
    }

    await connectDB();

    try {
        if (await User.exists({ role: ROLES.ADMIN })) {
            console.log('Admin already exists, nothing to do');
            return;
        }

        await userService.createUser(value);
        console.log('Admin created successfully');
    } catch (seedError) {
        console.error('Admin seed failed:', seedError.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedAdmin();
