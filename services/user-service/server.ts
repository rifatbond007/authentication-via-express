import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

import express, { Request, Response } from 'express';
import connectDB from './config/db';
import userRoutes from './models/user.routes';

const app = express();

const PORT = process.env.USER_SERVICE_PORT || 5002;

connectDB();

app.use(express.json());

app.use('/users', userRoutes);

app.get('/health', (req: Request, res: Response) => {
  res.json({ service: 'user-service', status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});
