/**
 * Custom HTTP Error class
 */
export class HttpError extends Error {
  constructor(statusCode, code, message, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true; // Distinguishes operational errors from programming errors
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Common HTTP error creators
 */
export const createBadRequestError = (message, details = null) => {
  return new HttpError(400, 'BAD_REQUEST', message, details);
};

export const createUnauthorizedError = (message = 'Unauthorized') => {
  return new HttpError(401, 'UNAUTHORIZED', message);
};

export const createNotFoundError = (message = 'Resource not found') => {
  return new HttpError(404, 'NOT_FOUND', message);
};

export const createInternalError = (message = 'Internal server error') => {
  return new HttpError(500, 'INTERNAL_ERROR', message);
};

export const createServiceUnavailableError = (message = 'Service temporarily unavailable') => {
  return new HttpError(503, 'SERVICE_UNAVAILABLE', message);
};
