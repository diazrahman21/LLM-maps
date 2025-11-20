import googleMapsService from '../services/googleMaps.service.js';
import logger from '../config/logger.js';
import config from '../config/env.js';

/**
 * LLM Controller
 * Handles HTTP requests from LLM tools (Open WebUI)
 */

/**
 * Process LLM query and return structured response
 * POST /api/llm/query
 */
export const processLLMQuery = async (req, res, next) => {
  try {
    const { message, latitude, longitude, radius } = req.body;

    logger.info('Processing LLM query', {
      message,
      latitude,
      longitude,
      radius,
    });

    // Use provided coordinates or default location
    const searchLat = latitude || config.defaultLocation.lat;
    const searchLng = longitude || config.defaultLocation.lng;
    const searchRadius = radius || config.search.defaultRadius;

    // Extract search intent from message (simple approach for this test)
    // In production, you might use NLP or more sophisticated parsing
    const searchQuery = extractSearchQuery(message);

    logger.info('Extracted search query', { searchQuery });

    // Call Google Maps service
    const places = await googleMapsService.searchPlaces(
      searchQuery,
      searchLat,
      searchLng,
      searchRadius
    );

    // Generate human-readable summary
    const summary = generateSummary(message, places, searchLat, searchLng);

    // Identify top recommendation
    const topPlace = places.length > 0 ? places[0] : null;

    // Return structured response for LLM
    res.json({
      success: true,
      query: {
        original_message: message,
        extracted_query: searchQuery,
        location: {
          latitude: searchLat,
          longitude: searchLng,
        },
        radius: searchRadius,
      },
      summary,
      places_found: places.length,
      top_recommendation: topPlace ? {
        name: topPlace.name,
        address: topPlace.address,
        rating: topPlace.rating,
        user_ratings_total: topPlace.user_ratings_total,
        latitude: topPlace.latitude,
        longitude: topPlace.longitude,
        embed_url: topPlace.embed_url,
        maps_url: topPlace.maps_url,
        directions_url: topPlace.directions_url,
        phone_number: topPlace.phone_number,
      } : null,
      all_places: places,
    });
  } catch (error) {
    logger.error('Error in processLLMQuery controller', {
      error: error.message,
      stack: error.stack,
    });
    next(error);
  }
};

/**
 * Extract search query from natural language message
 * This is a simplified approach for the coding test
 * @param {string} message - Natural language message
 * @returns {string} Search query
 */
function extractSearchQuery(message) {
  const lowerMessage = message.toLowerCase();

  // Common patterns for place searches
  const patterns = [
    { regex: /(?:find|show|search|where|locate|looking for)\s+(?:me\s+)?(?:a\s+)?(.+?)(?:\s+near|\s+in|\s+at|$)/i, group: 1 },
    { regex: /(?:good|best|nice|popular)\s+(.+?)(?:\s+near|\s+in|\s+at|$)/i, group: 1 },
    { regex: /where can i (?:get|find|have|eat)\s+(.+?)(?:\s+near|\s+in|\s+at|$)/i, group: 1 },
    { regex: /i want to (?:go to|eat|find|visit)\s+(.+?)(?:\s+near|\s+in|\s+at|$)/i, group: 1 },
    { regex: /(.+?)\s+near/i, group: 1 },
  ];

  for (const pattern of patterns) {
    const match = message.match(pattern.regex);
    if (match && match[pattern.group]) {
      return match[pattern.group].trim();
    }
  }

  // If no pattern matches, use the whole message
  // but clean it up a bit
  return message
    .replace(/(?:please|can you|could you|find me|show me|where is|where are)/gi, '')
    .trim();
}

/**
 * Generate human-readable summary of search results
 * @param {string} originalMessage - Original user message
 * @param {Array} places - Array of place results
 * @param {number} lat - Search latitude
 * @param {number} lng - Search longitude
 * @returns {string} Summary text
 */
function generateSummary(originalMessage, places, lat, lng) {
  if (places.length === 0) {
    return `I couldn't find any places matching your request: "${originalMessage}". Try adjusting your search query or location.`;
  }

  const count = places.length;
  const topPlace = places[0];

  let summary = `I found ${count} place${count > 1 ? 's' : ''} matching your request. `;

  if (topPlace) {
    summary += `The top recommendation is **${topPlace.name}** `;
    
    if (topPlace.rating) {
      summary += `with a rating of ${topPlace.rating} stars `;
      if (topPlace.user_ratings_total) {
        summary += `(${topPlace.user_ratings_total} reviews) `;
      }
    }
    
    summary += `located at ${topPlace.address}. `;

    if (topPlace.opening_hours?.open_now !== undefined) {
      summary += topPlace.opening_hours.open_now 
        ? 'It is currently open. ' 
        : 'It is currently closed. ';
    }

    summary += `\n\n📍 View on map: ${topPlace.maps_url}\n`;
    summary += `🧭 Get directions: ${topPlace.directions_url}`;
  }

  if (count > 1) {
    summary += `\n\nThere are ${count - 1} other option${count > 2 ? 's' : ''} available in the full results.`;
  }

  return summary;
}

/**
 * Health check endpoint for LLM service
 * GET /api/llm/health
 */
export const healthCheck = async (req, res) => {
  res.json({
    success: true,
    service: 'llm-integration',
    status: 'operational',
    timestamp: new Date().toISOString(),
    open_webui_configured: !!config.openWebUI.url,
  });
};
