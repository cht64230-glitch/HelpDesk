import ApiError from '../../shared/utils/ApiError.js';

export default function validate(schema) {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body ?? {});

        if (error) {
            return next(new ApiError(400, error.details[0].message));
        }

        req.body = value;
        next();
    };
}
