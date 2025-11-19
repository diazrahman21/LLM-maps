import axios from 'axios';
import config from '../config/env.js';
import logger from '../config/logger.js';
import { createServiceUnavailableError, createInternalError } from '../utils/httpError.js';

/**
 * Google Maps Service
 * Handles all interactions with Google Maps APIs
 */
class GoogleMapsService {
  constructor() {
    this.apiKey = config.googleMaps.apiKey;
    this.placesApiBaseUrl = 'https://maps.googleapis.com/maps/api/place';
    this.geocodingApiBaseUrl = 'https://maps.googleapis.com/maps/api/geocode';
  }

  /**
   * Search for places using Google Places API (Text Search)
   * @param {string} query - Search query
   * @param {number} latitude - Search center latitude
   * @param {number} longitude - Search center longitude
   * @param {number} radius - Search radius in meters
   * @returns {Promise<Array>} Array of place results
   */
  async searchPlaces(query, latitude, longitude, radius) {
    try {
      const location = `${latitude},${longitude}`;
      
      logger.info('Searching places', { query, location, radius });

      const response = await axios.get(`${this.placesApiBaseUrl}/textsearch/json`, {
        params: {
          query,
          location,
          radius,
          key: this.apiKey,
        },
        timeout: 10000, // 10 second timeout
      });

      if (response.data.status === 'ZERO_RESULTS') {
        logger.info('No places found for query', { query });
        return [];
      }

      if (response.data.status !== 'OK') {
        logger.error('Google Places API error', {
          status: response.data.status,
          errorMessage: response.data.error_message,
        });
        throw createServiceUnavailableError(
          `Google Maps API error: ${response.data.status}`
        );
      }

      // Limit results to configured max
      const results = response.data.results.slice(0, config.search.maxResults);

      // Transform results to our format
      const places = results.map((place) => this.transformPlaceResult(place));

      logger.info(`Found ${places.length} places`);
      return places;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        logger.error('Google Places API request failed', {
          error: error.message,
          code: error.code,
        });

        if (error.code === 'ECONNABORTED') {
          throw createServiceUnavailableError('Google Maps API request timeout');
        }

        throw createServiceUnavailableError('Failed to connect to Google Maps API');
      }

      throw error;
    }
  }

  /**
   * Search for places nearby using Google Places API (Nearby Search)
   * @param {string} type - Place type (restaurant, cafe, etc.)
   * @param {number} latitude - Search center latitude
   * @param {number} longitude - Search center longitude
   * @param {number} radius - Search radius in meters
   * @returns {Promise<Array>} Array of place results
   */
  async searchNearbyPlaces(type, latitude, longitude, radius) {
    try {
      const location = `${latitude},${longitude}`;
      
      logger.info('Searching nearby places', { type, location, radius });

      const response = await axios.get(`${this.placesApiBaseUrl}/nearbysearch/json`, {
        params: {
          location,
          radius,
          type,
          key: this.apiKey,
        },
        timeout: 10000,
      });

      if (response.data.status === 'ZERO_RESULTS') {
        logger.info('No nearby places found', { type });
        return [];
      }

      if (response.data.status !== 'OK') {
        logger.error('Google Places API error', {
          status: response.data.status,
          errorMessage: response.data.error_message,
        });
        throw createServiceUnavailableError(
          `Google Maps API error: ${response.data.status}`
        );
      }

      const results = response.data.results.slice(0, config.search.maxResults);
      const places = results.map((place) => this.transformPlaceResult(place));

      logger.info(`Found ${places.length} nearby places`);
      return places;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        logger.error('Google Places API request failed', {
          error: error.message,
          code: error.code,
        });

        if (error.code === 'ECONNABORTED') {
          throw createServiceUnavailableError('Google Maps API request timeout');
        }

        throw createServiceUnavailableError('Failed to connect to Google Maps API');
      }

      throw error;
    }
  }

  /**
   * Get place details by place_id
   * @param {string} placeId - Google Place ID
   * @returns {Promise<Object>} Detailed place information
   */
  async getPlaceDetails(placeId) {
    try {
      logger.info('Fetching place details', { placeId });

      const response = await axios.get(`${this.placesApiBaseUrl}/details/json`, {
        params: {
          place_id: placeId,
          fields: 'name,formatted_address,geometry,rating,opening_hours,formatted_phone_number,website,price_level,types,user_ratings_total',
          key: this.apiKey,
        },
        timeout: 10000,
      });

      if (response.data.status !== 'OK') {
        logger.error('Google Place Details API error', {
          status: response.data.status,
          errorMessage: response.data.error_message,
        });
        throw createServiceUnavailableError(
          `Google Maps API error: ${response.data.status}`
        );
      }

      return this.transformPlaceResult(response.data.result);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        logger.error('Google Place Details API request failed', {
          error: error.message,
          code: error.code,
        });
        throw createServiceUnavailableError('Failed to connect to Google Maps API');
      }

      throw error;
    }
  }

  /**
   * Transform Google Maps API place result to our format
   * @param {Object} place - Google Maps place object
   * @returns {Object} Transformed place object
   */
  transformPlaceResult(place) {
    const latitude = place.geometry?.location?.lat;
    const longitude = place.geometry?.location?.lng;
    const name = place.name || 'Unknown Place';
    const address = place.formatted_address || place.vicinity || 'Address not available';
    const placeId = place.place_id;

    // Generate Google Maps URLs
    const mapsUrl = this.generateMapsUrl(name, latitude, longitude, placeId);
    const embedUrl = this.generateEmbedUrl(placeId);
    const directionsUrl = this.generateDirectionsUrl(latitude, longitude, placeId);

    return {
      place_id: placeId,
      name,
      address,
      latitude,
      longitude,
      rating: place.rating || null,
      user_ratings_total: place.user_ratings_total || null,
      price_level: place.price_level || null,
      types: place.types || [],
      opening_hours: place.opening_hours ? {
        open_now: place.opening_hours.open_now,
        weekday_text: place.opening_hours.weekday_text || [],
      } : null,
      phone_number: place.formatted_phone_number || null,
      website: place.website || null,
      maps_url: mapsUrl,
      embed_url: embedUrl,
      directions_url: directionsUrl,
    };
  }

  /**
   * Generate Google Maps URL for viewing a place
   * @param {string} name - Place name
   * @param {number} lat - Latitude
   * @param {number} lng - Longitude
   * @param {string} placeId - Place ID
   * @returns {string} Google Maps URL
   */
  generateMapsUrl(name, lat, lng, placeId) {
    if (placeId) {
      // Use place_id for most accurate results
      return `https://www.google.com/maps/place/?q=place_id:${placeId}`;
    } else if (lat && lng) {
      // Fallback to coordinates and name
      const query = encodeURIComponent(`${name} ${lat},${lng}`);
      return `https://www.google.com/maps/search/?api=1&query=${query}`;
    } else {
      // Last resort: just use name
      const query = encodeURIComponent(name);
      return `https://www.google.com/maps/search/?api=1&query=${query}`;
    }
  }

  /**
   * Generate Google Maps Embed API URL
   * @param {string} placeId - Place ID
   * @returns {string} Embed URL
   */
  generateEmbedUrl(placeId) {
    if (placeId) {
      return `https://www.google.com/maps/embed/v1/place?key=${this.apiKey}&q=place_id:${placeId}`;
    }
    return null;
  }

  /**
   * Generate Google Maps directions URL
   * @param {number} lat - Destination latitude
   * @param {number} lng - Destination longitude
   * @param {string} placeId - Place ID
   * @returns {string} Directions URL
   */
  generateDirectionsUrl(lat, lng, placeId) {
    if (placeId) {
      return `https://www.google.com/maps/dir/?api=1&destination=place_id:${placeId}`;
    } else if (lat && lng) {
      return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    }
    return null;
  }

  /**
   * Geocode an address to coordinates
   * @param {string} address - Address to geocode
   * @returns {Promise<Object>} Coordinates {lat, lng}
   */
  async geocodeAddress(address) {
    try {
      logger.info('Geocoding address', { address });

      const response = await axios.get(`${this.geocodingApiBaseUrl}/json`, {
        params: {
          address,
          key: this.apiKey,
        },
        timeout: 10000,
      });

      if (response.data.status !== 'OK') {
        logger.error('Geocoding API error', {
          status: response.data.status,
          errorMessage: response.data.error_message,
        });
        throw createServiceUnavailableError(
          `Geocoding API error: ${response.data.status}`
        );
      }

      const location = response.data.results[0].geometry.location;
      return {
        lat: location.lat,
        lng: location.lng,
      };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        logger.error('Geocoding API request failed', {
          error: error.message,
          code: error.code,
        });
        throw createServiceUnavailableError('Failed to connect to Geocoding API');
      }

      throw error;
    }
  }
}

// Export singleton instance
export default new GoogleMapsService();
