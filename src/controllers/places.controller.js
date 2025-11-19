import googleMapsService from '../services/googleMaps.service.js';
import logger from '../config/logger.js';
import { createInternalError } from '../utils/httpError.js';

/**
 * Places Controller
 * Handles HTTP requests for place search and details
 */

/**
 * Search for places
 * POST /api/places/search
 */
export const searchPlaces = async (req, res, next) => {
  try {
    const { query, latitude, longitude, radius } = req.body;

    logger.info('Processing place search request', {
      query,
      latitude,
      longitude,
      radius,
    });

    // Call Google Maps service
    const places = await googleMapsService.searchPlaces(
      query,
      latitude,
      longitude,
      radius
    );

    // Return results
    res.json({
      success: true,
      query,
      location: {
        latitude,
        longitude,
      },
      radius,
      count: places.length,
      places,
    });
  } catch (error) {
    logger.error('Error in searchPlaces controller', {
      error: error.message,
      stack: error.stack,
    });
    next(error);
  }
};

/**
 * Get place details by place_id
 * GET /api/places/:placeId
 */
export const getPlaceDetails = async (req, res, next) => {
  try {
    const { placeId } = req.params;

    logger.info('Processing place details request', { placeId });

    // Call Google Maps service
    const place = await googleMapsService.getPlaceDetails(placeId);

    // Return result
    res.json({
      success: true,
      place,
    });
  } catch (error) {
    logger.error('Error in getPlaceDetails controller', {
      error: error.message,
      stack: error.stack,
    });
    next(error);
  }
};

/**
 * Health check endpoint for places service
 * GET /api/places/health
 */
export const healthCheck = async (req, res) => {
  res.json({
    success: true,
    service: 'places',
    status: 'operational',
    timestamp: new Date().toISOString(),
  });
};
