import app from './app.js';
import config from './config/env.js';
import logger from './config/logger.js';

const PORT = config.port;

// Start server
const server = app.listen(PORT, () => {
  logger.info(`🚀 Server started successfully`);
  logger.info(`📍 Environment: ${config.nodeEnv}`);
  logger.info(`🌐 Server running on port ${PORT}`);
  logger.info(`🔗 API URL: http://localhost:${PORT}`);
  logger.info(`📖 API Documentation: http://localhost:${PORT}/`);
  logger.info(`❤️  Health Check: http://localhost:${PORT}/health`);
});

// Graceful shutdown
const gracefulShutdown = (signal) => {
  logger.info(`\n${signal} received. Starting graceful shutdown...`);
  
  server.close(() => {
    logger.info('HTTP server closed');
    logger.info('Process terminated');
    process.exit(0);
  });

  // Force shutdown after 30 seconds
  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 30000);
};

// Handle shutdown signals
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', {
    error: error.message,
    stack: error.stack,
  });
  gracefulShutdown('UNCAUGHT_EXCEPTION');
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection:', {
    reason,
    promise,
  });
  gracefulShutdown('UNHANDLED_REJECTION');
});

export default server;
