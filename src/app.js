import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { requestLogger } from './middlewares/requestLogger.js';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js';
import { apiLimiter } from './config/rateLimit.js';
import placesRoutes from './routes/places.routes.js';
import llmRoutes from './routes/llm.routes.js';
import logger from './config/logger.js';

// Create Express app
const app = express();

// Trust proxy (for rate limiting behind reverse proxy)
app.set('trust proxy', 1);

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
}));

// Compression middleware
app.use(compression());

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use(requestLogger);

// Rate limiting
app.use('/api/', apiLimiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
  });
});

// API routes
app.use('/api/places', placesRoutes);
app.use('/api/llm', llmRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'LLM Google Maps Backend API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      places: {
        search: 'POST /api/places/search',
        details: 'GET /api/places/:placeId',
        health: 'GET /api/places/health',
      },
      llm: {
        query: 'POST /api/llm/query',
        health: 'GET /api/llm/health',
      },
    },
    documentation: 'See README.md for detailed API documentation',
  });
});

// 404 handler
app.use(notFoundHandler);

// Global error handler (must be last)
app.use(errorHandler);

export default app;
