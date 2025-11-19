import morgan from 'morgan';
import logger from '../config/logger.js';

// Custom token for response time in ms
morgan.token('response-time-ms', (req, res) => {
  if (!req._startAt || !res._startAt) {
    return '';
  }
  
  const ms = (res._startAt[0] - req._startAt[0]) * 1e3 +
    (res._startAt[1] - req._startAt[1]) * 1e-6;
  
  return ms.toFixed(2);
});

// Custom format
const format = ':method :url :status :response-time-ms ms - :res[content-length] bytes';

// Create stream object with write function that will be used by morgan
const stream = {
  write: (message) => {
    // Remove trailing newline
    logger.info(message.trim());
  },
};

// Create morgan middleware
export const requestLogger = morgan(format, { stream });

// Alternative: More detailed request logger middleware
export const detailedRequestLogger = (req, res, next) => {
  const startTime = Date.now();

  // Log request
  logger.info('Incoming request', {
    method: req.method,
    path: req.path,
    query: req.query,
    ip: req.ip,
    userAgent: req.get('user-agent'),
  });

  // Capture response
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    
    const logData = {
      method: req.method,
      path: req.path,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
    };

    if (res.statusCode >= 400) {
      logger.warn('Request completed with error', logData);
    } else {
      logger.info('Request completed', logData);
    }
  });

  next();
};
