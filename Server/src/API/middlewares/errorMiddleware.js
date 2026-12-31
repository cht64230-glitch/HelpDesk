export default function errorMiddleware(error, req, res, next) {
    console.error('Server error:', error);

    const statusCode = error.statusCode || 500;
    let message = error.message;

    if (statusCode === 500) {
        message = 'Internal Server Error';
    }

    res.status(statusCode).json({
        success: false,
        message: message
    });
}