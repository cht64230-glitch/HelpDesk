import 'dotenv/config';
import http from 'http';
import app from './app.js';
import connectDB from './DAL/config/db.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await connectDB();

        const server = http.createServer(app);

        server.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup error:', error);
        process.exit(1);
    }
}

startServer();
