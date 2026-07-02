import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import urlRoutes from './routes/urlRoutes.js';
import { redirectUrl } from './controllers/urlController.js';

dotenv.config();
connectDB();

const app = express();

// trust proxy is required when deploying behind reverse proxies (like Render or Heroku) for secure cookies
app.set('trust proxy', 1);

// credentials: true is required for sending HTTP-only JWT cookies across CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API server is running',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/url', urlRoutes);

// root route catches short codes for redirection
app.get('/:shortCode', redirectUrl);

app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
