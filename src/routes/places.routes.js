import express from 'express';
import * as placesController from '../controllers/places.controller.js';
import { validateRequest, validateParams } from '../middlewares/validateRequest.js';
import { searchPlacesSchema, placeIdSchema } from '../models/places.schema.js';

const router = express.Router();

/**
 * @route   GET /api/places/health
 * @desc    Health check for places service
 * @access  Public
 */
router.get('/health', placesController.healthCheck);

/**
 * @route   POST /api/places/search
 * @desc    Search for places using Google Maps API
 * @access  Public
 * @body    { query, latitude?, longitude?, radius? }
 */
router.post(
  '/search',
  validateRequest(searchPlacesSchema),
  placesController.searchPlaces
);

/**
 * @route   GET /api/places/:placeId
 * @desc    Get detailed information about a specific place
 * @access  Public
 * @params  placeId - Google Place ID
 */
router.get(
  '/:placeId',
  validateParams(placeIdSchema),
  placesController.getPlaceDetails
);

export default router;
