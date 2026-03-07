import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

import express, { Request, Response } from 'express';
import connectDB from './config/db';
import authRoutes from './models/auth.routes';

const app = express();

const PORT = process.env.AUTH_SERVICE_PORT || 5001;

connectDB();

app.use(express.json());

app.use('/auth', authRoutes);

app.get('/health', (req: Request, res: Response) => {
  res.json({ service: 'auth-service', status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});
