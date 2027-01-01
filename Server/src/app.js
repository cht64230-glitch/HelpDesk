import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import notFound from './API/middlewares/notFound.js';
import errorMiddleware from './API/middlewares/errorMiddleware.js';
import requestLogger from './API/middlewares/requestLogger.js';
import authRoutes from './API/routes/authRoutes.js';
import userRoutes from './API/routes/userRoutes.js';

const app = express();

app.use(requestLogger);
app.use(cors());
app.use(helmet());
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Help Desk API is running'
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.use(notFound);
app.use(errorMiddleware);

export default app;
