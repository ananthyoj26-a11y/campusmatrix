import express, { Express, Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { config } from 'dotenv';

// Load environment variables
config();

import authRoutes from './modules/auth/routes';
import userRoutes from './modules/users/routes';
import aiRoutes from './modules/ai/routes';
import dashboardRoutes from './modules/dashboard/routes';
import careerRoutes from './modules/career/routes';
import jobRoutes from './modules/jobs/routes';
import codingRoutes from './modules/coding/routes';
import forumRoutes from './modules/forum/routes';
import eventRoutes from './modules/events/routes';
import clubRoutes from './modules/clubs/routes';

import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';
import { authenticateToken } from './middleware/auth';

const app: Express = express();
const PORT = process.env.PORT || 5000;

// ============================================
// SECURITY MIDDLEWARE
// ============================================

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: 'Too many requests, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

// ============================================
// BODY PARSER MIDDLEWARE
// ============================================

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// ============================================
// LOGGING MIDDLEWARE
// ============================================

app.use(requestLogger);

// ============================================
// HEALTH CHECK
// ============================================

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

// ============================================
// API ROUTES (v1)
// ============================================

const apiRouter = express.Router();

// Public routes
apiRouter.use('/auth', authRoutes);

// Protected routes
apiRouter.use('/users', authenticateToken, userRoutes);
apiRouter.use('/ai', authenticateToken, aiRoutes);
apiRouter.use('/dashboard', authenticateToken, dashboardRoutes);
apiRouter.use('/career', authenticateToken, careerRoutes);
apiRouter.use('/jobs', authenticateToken, jobRoutes);
apiRouter.use('/coding', authenticateToken, codingRoutes);
apiRouter.use('/forum', authenticateToken, forumRoutes);
apiRouter.use('/events', authenticateToken, eventRoutes);
apiRouter.use('/clubs', authenticateToken, clubRoutes);

app.use('/api/v1', apiRouter);

// ============================================
// 404 HANDLER
// ============================================

app.use('*', (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
  });
});

// ============================================
// ERROR HANDLING MIDDLEWARE
// ============================================

app.use(errorHandler);

// ============================================
// SERVER STARTUP
// ============================================

export const startServer = async () => {
  try {
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`📍 Environment: ${process.env.NODE_ENV}`);
      console.log(`🔗 API Base: http://localhost:${PORT}/api/v1`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

export default app;
