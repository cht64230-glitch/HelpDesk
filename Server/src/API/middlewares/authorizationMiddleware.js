import ApiError from '../../shared/utils/ApiError.js';

export default function authorize(...allowedRoles) {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user?.role)) {
            return next(new ApiError(403, 'Access denied'));
        }

        next();
    };
}
