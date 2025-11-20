/**
 * Mock Google Maps Service
 * Digunakan untuk testing ketika billing belum aktif
 */

import logger from '../config/logger.js';

class MockGoogleMapsService {
  constructor() {
    logger.warn('🔶 USING MOCK GOOGLE MAPS SERVICE - For testing only!');
    logger.warn('🔶 Enable billing and set USE_MOCK_MAPS=false in .env to use real API');
  }

  /**
   * Mock search places
   */
  async searchPlaces(query, latitude, longitude, radius) {
    logger.info('Mock: Searching places', { query, latitude, longitude, radius });

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock data untuk Yogyakarta area
    const mockPlaces = [
      {
        place_id: 'ChIJMOCK001',
        name: `${query} - Malioboro`,
        address: 'Jl. Malioboro No. 123, Yogyakarta, Special Region of Yogyakarta 55271',
        latitude: latitude + 0.001,
        longitude: longitude + 0.001,
        rating: 4.5,
        user_ratings_total: 256,
        price_level: 2,
        types: ['restaurant', 'food', 'point_of_interest'],
        opening_hours: {
          open_now: true,
          weekday_text: [
            'Monday: 10:00 AM – 10:00 PM',
            'Tuesday: 10:00 AM – 10:00 PM',
            'Wednesday: 10:00 AM – 10:00 PM',
            'Thursday: 10:00 AM – 10:00 PM',
            'Friday: 10:00 AM – 11:00 PM',
            'Saturday: 10:00 AM – 11:00 PM',
            'Sunday: 10:00 AM – 10:00 PM'
          ]
        },
        phone_number: '+62 274 555123',
        website: 'https://example.com',
        maps_url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
        embed_url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.0!2d110.3670!3d-7.7828',
        directions_url: `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`
      },
      {
        place_id: 'ChIJMOCK002',
        name: `${query} - Prawirotaman`,
        address: 'Jl. Prawirotaman No. 45, Yogyakarta, Special Region of Yogyakarta 55153',
        latitude: latitude - 0.002,
        longitude: longitude + 0.002,
        rating: 4.3,
        user_ratings_total: 128,
        price_level: 2,
        types: ['restaurant', 'food'],
        opening_hours: {
          open_now: true,
          weekday_text: []
        },
        phone_number: '+62 274 555456',
        website: null,
        maps_url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
        embed_url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.1!2d110.3690!3d-7.8028',
        directions_url: `https://www.google.com/maps/dir/?api=1&destination=${latitude - 0.002},${longitude + 0.002}`
      },
      {
        place_id: 'ChIJMOCK003',
        name: `${query} - Jalan Solo`,
        address: 'Jl. Solo KM 7, Yogyakarta, Special Region of Yogyakarta 55284',
        latitude: latitude + 0.003,
        longitude: longitude + 0.003,
        rating: 4.7,
        user_ratings_total: 342,
        price_level: 3,
        types: ['restaurant', 'food', 'point_of_interest', 'establishment'],
        opening_hours: {
          open_now: false,
          weekday_text: [
            'Monday: Closed',
            'Tuesday: 11:00 AM – 9:00 PM',
            'Wednesday: 11:00 AM – 9:00 PM',
            'Thursday: 11:00 AM – 9:00 PM',
            'Friday: 11:00 AM – 10:00 PM',
            'Saturday: 11:00 AM – 10:00 PM',
            'Sunday: 11:00 AM – 9:00 PM'
          ]
        },
        phone_number: '+62 274 555789',
        website: 'https://example-restaurant.com',
        maps_url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
        embed_url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.2!2d110.3900!3d-7.7528',
        directions_url: `https://www.google.com/maps/dir/?api=1&destination=${latitude + 0.003},${longitude + 0.003}`
      }
    ];

    logger.info(`Mock: Found ${mockPlaces.length} places`);
    return mockPlaces;
  }

  /**
   * Mock search nearby places
   */
  async searchNearbyPlaces(type, latitude, longitude, radius) {
    logger.info('Mock: Searching nearby places', { type, latitude, longitude, radius });
    
    await new Promise(resolve => setTimeout(resolve, 500));

    return this.searchPlaces(type, latitude, longitude, radius);
  }

  /**
   * Mock get place details
   */
  async getPlaceDetails(placeId) {
    logger.info('Mock: Fetching place details', { placeId });
    
    await new Promise(resolve => setTimeout(resolve, 300));

    return {
      place_id: placeId,
      name: 'Mock Restaurant',
      address: 'Jl. Mock Street No. 1, Yogyakarta',
      latitude: -7.7828,
      longitude: 110.3670,
      rating: 4.5,
      user_ratings_total: 200,
      price_level: 2,
      types: ['restaurant', 'food'],
      opening_hours: {
        open_now: true,
        weekday_text: ['Monday: 10:00 AM – 10:00 PM']
      },
      phone_number: '+62 274 555000',
      website: 'https://example.com',
      maps_url: 'https://www.google.com/maps/search/?api=1&query=Mock+Restaurant',
      embed_url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.0!2d110.3670!3d-7.7828',
      directions_url: 'https://www.google.com/maps/dir/?api=1&destination=-7.7828,110.3670'
    };
  }

  /**
   * Mock geocode address
   */
  async geocodeAddress(address) {
    logger.info('Mock: Geocoding address', { address });
    
    await new Promise(resolve => setTimeout(resolve, 300));

    return {
      lat: -7.7828,
      lng: 110.3670
    };
  }
}

export default new MockGoogleMapsService();
