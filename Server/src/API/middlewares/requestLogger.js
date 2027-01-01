export default function requestLogger(req, res, next) {
    const date = new Date().toISOString();

    res.on('finish', () => {
        console.log(`${date} | ${req.method} | ${req.originalUrl} | ${res.statusCode}`);
    });

    next();
}
