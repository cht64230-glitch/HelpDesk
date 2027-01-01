
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import notFound from './API/middlewares/notFound.js';
import errorMiddleware from './API/middlewares/errorMiddleware.js';
import requestLogger from './API/middlewares/requestLogger.js';

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(requestLogger);


app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Help Desk API is running'
    });
});


app.use(notFound);
app.use(errorMiddleware);

export default app;
