import express, { NextFunction, Request, Response } from 'express';
import config from './config';
import cors from 'cors';
import errorHandler from './middlewares/errorHandler';
import { authRoutes } from './routes';
import cookieParser from 'cookie-parser';

const app = express();

/** middlewares */
app.use(express.json());
app.use(
  cors({
    origin: config.FRONTEND_URL,
    credentials: true,
  })
);
app.use(cookieParser());

/** Routes */
app.use('/api/v1/auth', authRoutes);

/** 404 routes */
app.use((_, res: Response) => {
  res.status(404).json({ message: 'Not Found' });
});

/** Global Error catch */
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  errorHandler(err, req, res, next);
});

app.listen(config.PORT, () => {
  console.log(`Server is running on http://localhost:${config.PORT}`);
});
