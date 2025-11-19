import axios from 'axios';
import googleMapsService from '../src/services/googleMaps.service.js';
import config from '../src/config/env.js';

// Mock axios
jest.mock('axios');

describe('GoogleMapsService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('searchPlaces', () => {
    const mockGooglePlacesResponse = {
      data: {
        status: 'OK',
        results: [
          {
            place_id: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
            name: 'Test Restaurant',
            formatted_address: '123 Test St, Test City',
            geometry: {
              location: {
                lat: -7.7829,
                lng: 110.3671,
              },
            },
            rating: 4.5,
            user_ratings_total: 100,
            price_level: 2,
            types: ['restaurant', 'food'],
            opening_hours: {
              open_now: true,
            },
          },
        ],
      },
    };

    test('should successfully search for places', async () => {
      axios.get.mockResolvedValue(mockGooglePlacesResponse);

      const result = await googleMapsService.searchPlaces(
        'restaurant',
        -7.7828,
        110.3670,
        5000
      );

      expect(axios.get).toHaveBeenCalledWith(
        expect.stringContaining('/place/textsearch/json'),
        expect.objectContaining({
          params: {
            query: 'restaurant',
            location: '-7.7828,110.367',
            radius: 5000,
            key: config.googleMaps.apiKey,
          },
        })
      );

      expect(result).toHaveLength(1);
      expect(result[0]).toMatchObject({
        place_id: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
        name: 'Test Restaurant',
        address: '123 Test St, Test City',
        latitude: -7.7829,
        longitude: 110.3671,
        rating: 4.5,
      });
      expect(result[0].maps_url).toContain('google.com/maps');
      expect(result[0].embed_url).toContain('google.com/maps/embed');
    });

    test('should return empty array when no results found', async () => {
      axios.get.mockResolvedValue({
        data: {
          status: 'ZERO_RESULTS',
          results: [],
        },
      });

      const result = await googleMapsService.searchPlaces(
        'nonexistent place',
        -7.7828,
        110.3670,
        5000
      );

      expect(result).toEqual([]);
    });

    test('should throw error when API returns error status', async () => {
      axios.get.mockResolvedValue({
        data: {
          status: 'REQUEST_DENIED',
          error_message: 'Invalid API key',
        },
      });

      await expect(
        googleMapsService.searchPlaces('restaurant', -7.7828, 110.3670, 5000)
      ).rejects.toThrow('Google Maps API error');
    });

    test('should throw error when network request fails', async () => {
      axios.get.mockRejectedValue(new Error('Network error'));
      axios.isAxiosError = jest.fn().mockReturnValue(true);

      await expect(
        googleMapsService.searchPlaces('restaurant', -7.7828, 110.3670, 5000)
      ).rejects.toThrow();
    });

    test('should handle timeout errors', async () => {
      const timeoutError = new Error('timeout');
      timeoutError.code = 'ECONNABORTED';
      axios.get.mockRejectedValue(timeoutError);
      axios.isAxiosError = jest.fn().mockReturnValue(true);

      await expect(
        googleMapsService.searchPlaces('restaurant', -7.7828, 110.3670, 5000)
      ).rejects.toThrow('timeout');
    });

    test('should limit results to MAX_SEARCH_RESULTS', async () => {
      const manyResults = Array.from({ length: 20 }, (_, i) => ({
        place_id: `place_${i}`,
        name: `Place ${i}`,
        formatted_address: `${i} Test St`,
        geometry: {
          location: {
            lat: -7.7829 + i * 0.001,
            lng: 110.3671 + i * 0.001,
          },
        },
      }));

      axios.get.mockResolvedValue({
        data: {
          status: 'OK',
          results: manyResults,
        },
      });

      const result = await googleMapsService.searchPlaces(
        'restaurant',
        -7.7828,
        110.3670,
        5000
      );

      expect(result.length).toBeLessThanOrEqual(config.search.maxResults);
    });
  });

  describe('transformPlaceResult', () => {
    test('should correctly transform place result with all fields', () => {
      const googlePlace = {
        place_id: 'ChIJ123',
        name: 'Test Cafe',
        formatted_address: '456 Coffee St',
        vicinity: 'Near Park',
        geometry: {
          location: {
            lat: -7.7830,
            lng: 110.3665,
          },
        },
        rating: 4.7,
        user_ratings_total: 200,
        price_level: 2,
        types: ['cafe', 'food'],
        opening_hours: {
          open_now: true,
          weekday_text: ['Monday: 8:00 AM – 8:00 PM'],
        },
        formatted_phone_number: '+62 123 456 789',
        website: 'https://testcafe.com',
      };

      const result = googleMapsService.transformPlaceResult(googlePlace);

      expect(result).toMatchObject({
        place_id: 'ChIJ123',
        name: 'Test Cafe',
        address: '456 Coffee St',
        latitude: -7.7830,
        longitude: 110.3665,
        rating: 4.7,
        user_ratings_total: 200,
        price_level: 2,
        types: ['cafe', 'food'],
        phone_number: '+62 123 456 789',
        website: 'https://testcafe.com',
      });

      expect(result.opening_hours).toEqual({
        open_now: true,
        weekday_text: ['Monday: 8:00 AM – 8:00 PM'],
      });

      expect(result.maps_url).toBeTruthy();
      expect(result.embed_url).toBeTruthy();
      expect(result.directions_url).toBeTruthy();
    });

    test('should handle missing optional fields gracefully', () => {
      const minimalPlace = {
        place_id: 'ChIJ456',
        name: 'Minimal Place',
        geometry: {
          location: {
            lat: -7.7828,
            lng: 110.3670,
          },
        },
      };

      const result = googleMapsService.transformPlaceResult(minimalPlace);

      expect(result.place_id).toBe('ChIJ456');
      expect(result.name).toBe('Minimal Place');
      expect(result.rating).toBeNull();
      expect(result.opening_hours).toBeNull();
      expect(result.phone_number).toBeNull();
      expect(result.website).toBeNull();
    });
  });

  describe('generateMapsUrl', () => {
    test('should generate URL with place_id when available', () => {
      const url = googleMapsService.generateMapsUrl(
        'Test Place',
        -7.7828,
        110.3670,
        'ChIJ123'
      );

      expect(url).toContain('place_id:ChIJ123');
    });

    test('should generate URL with coordinates when place_id not available', () => {
      const url = googleMapsService.generateMapsUrl(
        'Test Place',
        -7.7828,
        110.3670,
        null
      );

      expect(url).toContain('-7.7828');
      expect(url).toContain('110.367');
    });

    test('should generate URL with name only when neither place_id nor coordinates available', () => {
      const url = googleMapsService.generateMapsUrl('Test Place', null, null, null);

      expect(url).toContain('Test%20Place');
    });
  });

  describe('generateEmbedUrl', () => {
    test('should generate embed URL with place_id', () => {
      const url = googleMapsService.generateEmbedUrl('ChIJ123');

      expect(url).toContain('maps/embed/v1/place');
      expect(url).toContain('place_id:ChIJ123');
      expect(url).toContain(`key=${config.googleMaps.apiKey}`);
    });

    test('should return null when place_id not provided', () => {
      const url = googleMapsService.generateEmbedUrl(null);

      expect(url).toBeNull();
    });
  });

  describe('generateDirectionsUrl', () => {
    test('should generate directions URL with place_id', () => {
      const url = googleMapsService.generateDirectionsUrl(-7.7828, 110.3670, 'ChIJ123');

      expect(url).toContain('maps/dir');
      expect(url).toContain('place_id:ChIJ123');
    });

    test('should generate directions URL with coordinates when place_id not available', () => {
      const url = googleMapsService.generateDirectionsUrl(-7.7828, 110.3670, null);

      expect(url).toContain('-7.7828');
      expect(url).toContain('110.367');
    });

    test('should return null when neither place_id nor coordinates provided', () => {
      const url = googleMapsService.generateDirectionsUrl(null, null, null);

      expect(url).toBeNull();
    });
  });

  describe('searchNearbyPlaces', () => {
    test('should successfully search for nearby places', async () => {
      axios.get.mockResolvedValue({
        data: {
          status: 'OK',
          results: [
            {
              place_id: 'ChIJ789',
              name: 'Nearby Cafe',
              vicinity: 'Near you',
              geometry: {
                location: {
                  lat: -7.7825,
                  lng: 110.3668,
                },
              },
            },
          ],
        },
      });

      const result = await googleMapsService.searchNearbyPlaces(
        'cafe',
        -7.7828,
        110.3670,
        1000
      );

      expect(axios.get).toHaveBeenCalledWith(
        expect.stringContaining('/place/nearbysearch/json'),
        expect.objectContaining({
          params: {
            location: '-7.7828,110.367',
            radius: 1000,
            type: 'cafe',
            key: config.googleMaps.apiKey,
          },
        })
      );

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Nearby Cafe');
    });
  });

  describe('geocodeAddress', () => {
    test('should successfully geocode an address', async () => {
      axios.get.mockResolvedValue({
        data: {
          status: 'OK',
          results: [
            {
              geometry: {
                location: {
                  lat: -7.7828,
                  lng: 110.3670,
                },
              },
            },
          ],
        },
      });

      const result = await googleMapsService.geocodeAddress('Tugu Yogyakarta');

      expect(axios.get).toHaveBeenCalledWith(
        expect.stringContaining('/geocode/json'),
        expect.objectContaining({
          params: {
            address: 'Tugu Yogyakarta',
            key: config.googleMaps.apiKey,
          },
        })
      );

      expect(result).toEqual({
        lat: -7.7828,
        lng: 110.3670,
      });
    });

    test('should throw error when geocoding fails', async () => {
      axios.get.mockResolvedValue({
        data: {
          status: 'ZERO_RESULTS',
        },
      });

      await expect(
        googleMapsService.geocodeAddress('Invalid Address XYZ123')
      ).rejects.toThrow();
    });
  });
});
