import Joi from 'joi';
import config from '../config/env.js';

/**
 * Schema for POST /api/places/search
 */
export const searchPlacesSchema = Joi.object({
  query: Joi.string()
    .required()
    .min(2)
    .max(200)
    .trim()
    .messages({
      'string.empty': 'Query is required',
      'string.min': 'Query must be at least 2 characters long',
      'string.max': 'Query must not exceed 200 characters',
      'any.required': 'Query is required',
    }),

  latitude: Joi.number()
    .min(-90)
    .max(90)
    .default(config.defaultLocation.lat)
    .messages({
      'number.min': 'Latitude must be between -90 and 90',
      'number.max': 'Latitude must be between -90 and 90',
    }),

  longitude: Joi.number()
    .min(-180)
    .max(180)
    .default(config.defaultLocation.lng)
    .messages({
      'number.min': 'Longitude must be between -180 and 180',
      'number.max': 'Longitude must be between -180 and 180',
    }),

  radius: Joi.number()
    .integer()
    .min(100)
    .max(50000)
    .default(config.search.defaultRadius)
    .messages({
      'number.min': 'Radius must be at least 100 meters',
      'number.max': 'Radius must not exceed 50000 meters (50km)',
      'number.integer': 'Radius must be an integer',
    }),
});

/**
 * Schema for POST /api/llm/query
 */
export const llmQuerySchema = Joi.object({
  message: Joi.string()
    .required()
    .min(3)
    .max(500)
    .trim()
    .messages({
      'string.empty': 'Message is required',
      'string.min': 'Message must be at least 3 characters long',
      'string.max': 'Message must not exceed 500 characters',
      'any.required': 'Message is required',
    }),

  latitude: Joi.number()
    .min(-90)
    .max(90)
    .optional()
    .messages({
      'number.min': 'Latitude must be between -90 and 90',
      'number.max': 'Latitude must be between -90 and 90',
    }),

  longitude: Joi.number()
    .min(-180)
    .max(180)
    .optional()
    .messages({
      'number.min': 'Longitude must be between -180 and 180',
      'number.max': 'Longitude must be between -180 and 180',
    }),

  radius: Joi.number()
    .integer()
    .min(100)
    .max(50000)
    .optional()
    .messages({
      'number.min': 'Radius must be at least 100 meters',
      'number.max': 'Radius must not exceed 50000 meters (50km)',
      'number.integer': 'Radius must be an integer',
    }),
});

/**
 * Schema for GET /api/places/:placeId
 */
export const placeIdSchema = Joi.object({
  placeId: Joi.string()
    .required()
    .pattern(/^[A-Za-z0-9_-]+$/)
    .messages({
      'string.empty': 'Place ID is required',
      'string.pattern.base': 'Invalid place ID format',
      'any.required': 'Place ID is required',
    }),
});
