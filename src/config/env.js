import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const config = {
  // Server
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 3000,

  // Google Maps API
  googleMaps: {
    apiKey: process.env.GOOGLE_MAPS_API_KEY,
  },

  // Default Location (Yogyakarta, Indonesia)
  defaultLocation: {
    lat: parseFloat(process.env.DEFAULT_LOCATION_LAT) || -7.7828,
    lng: parseFloat(process.env.DEFAULT_LOCATION_LNG) || 110.3670,
  },

  // Search Configuration
  search: {
    defaultRadius: parseInt(process.env.DEFAULT_SEARCH_RADIUS, 10) || 5000,
    maxResults: parseInt(process.env.MAX_SEARCH_RESULTS, 10) || 10,
  },

  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 60000, // 1 minute
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 30,
  },

  // Open WebUI
  openWebUI: {
    url: process.env.OPENWEBUI_URL || 'http://localhost:8080',
  },

  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
};

// Validate required configuration
const validateConfig = () => {
  const errors = [];

  if (!config.googleMaps.apiKey) {
    errors.push('GOOGLE_MAPS_API_KEY is required');
  }

  if (errors.length > 0) {
    throw new Error(`Configuration validation failed:\n${errors.join('\n')}`);
  }
};

validateConfig();

export default config;
