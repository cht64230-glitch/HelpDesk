import * as userService from './userService.js';
import * as userRepository from '../../DAL/repositories/userRepository.js';
import { comparePassword } from '../../shared/utils/hashPassword.js';
import generateToken from '../../shared/utils/generateToken.js';
import ApiError from '../../shared/utils/ApiError.js';

export async function register({ name, email, password, phone }) {
    return userService.createUser({ name, email, password, phone });
}

export async function login({ email, password }) {
    const user = await userRepository.findUserByEmailWithPassword(email);

    if (!user || !(await comparePassword(password, user.password))) {
        throw new ApiError(401, 'Invalid email or password');
    }

    if (!user.isActive) {
        throw new ApiError(403, 'Account is deactivated');
    }

    const token = generateToken({ id: user.id, role: user.role });
    const { password: _, ...safeUser } = user.toObject();

    return { token, user: safeUser };
}
