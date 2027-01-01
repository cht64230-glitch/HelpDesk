import mongoose from 'mongoose';
import * as userRepository from '../../DAL/repositories/userRepository.js';
import { hashPassword } from '../../shared/utils/hashPassword.js';
import ApiError from '../../shared/utils/ApiError.js';

function ensureValidId(userId) {
    if (!mongoose.isValidObjectId(userId)) {
        throw new ApiError(400, 'Invalid user id');
    }
}

export async function createUser(data) {
    const existing = await userRepository.findUserByEmail(data.email);

    if (existing) {
        throw new ApiError(409, 'Email already in use');
    }

    const password = await hashPassword(data.password);
    const user = await userRepository.createUser({ ...data, password });

    const { password: _, ...safeUser } = user.toObject();
    return safeUser;
}

export async function getAllUsers() {
    return userRepository.findAllUsers().lean();
}

export async function getUserById(userId) {
    ensureValidId(userId);

    const user = await userRepository.findUserById(userId).lean();

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return user;
}

export async function updateUser(userId, data) {
    ensureValidId(userId);

    const updates = {};

    if (data.name) updates.name = data.name;
    if (data.email) updates.email = data.email;
    if (data.phone) updates.phone = data.phone;
    if (data.avatar) updates.avatar = data.avatar;

    if (updates.email) {
        const existing = await userRepository.findUserByEmail(updates.email);

        if (existing && existing.id !== userId) {
            throw new ApiError(409, 'Email already in use');
        }
    }

    const user = await userRepository.updateUserById(userId, updates).lean();

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return user;
}

export async function updateUserRole(userId, role, currentUserId) {
    ensureValidId(userId);

    // an admin who changes their own role could leave the system without an admin
    if (userId.toLowerCase() === currentUserId) {
        throw new ApiError(400, 'You cannot change your own role');
    }

    const user = await userRepository.updateUserById(userId, { role }).lean();

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return user;
}

export async function updateUserStatus(userId, isActive, currentUserId) {
    ensureValidId(userId);

    if (userId.toLowerCase() === currentUserId) {
        throw new ApiError(400, 'You cannot change your own status');
    }

    const user = await userRepository.updateUserById(userId, { isActive }).lean();

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return user;
}

export async function deactivateUser(userId, currentUserId) {
    ensureValidId(userId);

    // an admin who deactivates their own account could leave the system without an admin
    if (userId.toLowerCase() === currentUserId) {
        throw new ApiError(400, 'You cannot deactivate your own account');
    }

    const user = await userRepository.updateUserById(userId, { isActive: false }).lean();

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return user;
}
