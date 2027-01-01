import jwt from 'jsonwebtoken';
import * as userRepository from '../../DAL/repositories/userRepository.js';
import ApiError from '../../shared/utils/ApiError.js';

export default async function authMiddleware(req, res, next) {
    const [scheme, token] = req.headers.authorization?.split(' ') ?? [];

    if (scheme !== 'Bearer' || !token) {
        throw new ApiError(401, 'Authentication required');
    }

    let payload;

    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
        throw new ApiError(401, 'Invalid or expired token');
    }

    // read from the database, so deactivation and role changes apply at once
    const user = await userRepository.findUserById(payload.id).lean();

    if (!user || !user.isActive) {
        throw new ApiError(401, 'User is not active');
    }

    req.user = { id: user._id.toString(), role: user.role };
    next();
}
