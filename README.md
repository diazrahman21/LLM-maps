# LLM Google Maps Backend API

A production-ready Node.js/Express backend API that integrates Google Maps Places API with local LLMs (via Open WebUI) to enable natural language place discovery. Users can ask an LLM questions like "Where can I find good ramen near Tugu Yogyakarta?" and receive interactive map results with embedded map views and direct links.

## 🌟 Features

- **Natural Language Processing**: Interact with Google Maps through conversational queries
- **Google Maps Integration**: 
  - Places API (Text Search & Nearby Search)
  - Maps Embed API for embeddable maps
  - Direct Google Maps links for navigation
  - Geocoding API for address resolution
- **LLM Integration**: Ready-to-use tool definition for Open WebUI
- **Production-Ready**:
  - Comprehensive error handling and logging
  - Rate limiting for API protection
  - Input validation with Joi schemas
  - Security best practices (Helmet, CORS)
  - Structured logging with Winston
- **Clean Architecture**: Separation of concerns (routes, controllers, services, middleware)

## 🏗️ Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.x
- **Module System**: ES Modules
- **HTTP Client**: Axios
- **Validation**: Joi
- **Logging**: Winston
- **Security**: Helmet, express-rate-limit
- **Testing**: Jest

## 📁 Project Structure

```
├── src/
│   ├── index.js                 # Application entry point
│   ├── app.js                   # Express app configuration
│   ├── config/
│   │   ├── env.js              # Environment configuration
│   │   ├── logger.js           # Winston logger setup
│   │   └── rateLimit.js        # Rate limiting configuration
│   ├── routes/
│   │   ├── places.routes.js    # Places API routes
│   │   └── llm.routes.js       # LLM integration routes
│   ├── controllers/
│   │   ├── places.controller.js # Places request handlers
│   │   └── llm.controller.js   # LLM query handlers
│   ├── services/
│   │   └── googleMaps.service.js # Google Maps API integration
│   ├── middlewares/
│   │   ├── errorHandler.js     # Global error handling
│   │   ├── requestLogger.js    # HTTP request logging
│   │   └── validateRequest.js  # Request validation
│   ├── models/
│   │   └── places.schema.js    # Joi validation schemas
│   └── utils/
│       └── httpError.js        # Custom error classes
├── tests/
│   └── googleMaps.service.test.js # Unit tests
├── logs/                        # Application logs (auto-generated)
├── .env.example                 # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Google Cloud account with Maps API enabled
- Google Maps API key with the following APIs enabled:
  - Places API
  - Maps Embed API
  - Geocoding API (optional)

### Google Cloud Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the following APIs:
   - Go to "APIs & Services" > "Library"
   - Search and enable "Places API"
   - Search and enable "Maps Embed API"
   - Search and enable "Geocoding API" (optional)
4. Create API credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy the API key
   - (Recommended) Restrict the API key:
     - Set application restrictions (HTTP referrers or IP addresses)
     - Set API restrictions to only the APIs you need
5. Set up billing (Google provides $200 free credit monthly)

### Installation

1. Clone or extract the project:
```bash
cd "d:\Perkuliahan saya\project saya\Tes LLM AI"
```

2. Install dependencies:
```bash
npm install
```

3. Create environment configuration:
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your Google Maps API key
# On Windows, you can use notepad:
notepad .env
```

4. Configure your `.env` file:
```env
NODE_ENV=development
PORT=3000

# Replace with your actual Google Maps API key
GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX

# Default location (Yogyakarta, Indonesia - Tugu Monument)
DEFAULT_LOCATION_LAT=-7.7828
DEFAULT_LOCATION_LNG=110.3670

# Search configuration
DEFAULT_SEARCH_RADIUS=5000
MAX_SEARCH_RESULTS=10

# Rate limiting (30 requests per minute)
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=30

# Open WebUI URL (if you're running it)
OPENWEBUI_URL=http://localhost:8080

# Logging
LOG_LEVEL=info
```

### Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on `http://localhost:3000` (or your configured PORT).

### Verify Installation

Check if the server is running:
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "success": true,
  "status": "healthy",
  "timestamp": "2025-11-19T10:30:00.000Z",
  "uptime": 5.123,
  "environment": "development"
}
```

## 📡 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### 1. Search Places
Search for places using natural language or structured queries.

**Endpoint**: `POST /api/places/search`

**Request Body**:
```json
{
  "query": "ramen restaurant",
  "latitude": -7.7828,
  "longitude": 110.3670,
  "radius": 5000
}
```

**Parameters**:
- `query` (required): Search query string (2-200 characters)
- `latitude` (optional): Search center latitude (-90 to 90). Default: configured default location
- `longitude` (optional): Search center longitude (-180 to 180). Default: configured default location
- `radius` (optional): Search radius in meters (100-50000). Default: 5000

**Example Request** (using curl):
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "ramen near Tugu Yogyakarta",
    "latitude": -7.7828,
    "longitude": 110.3670,
    "radius": 5000
  }'
```

**Example Response**:
```json
{
  "success": true,
  "query": "ramen near Tugu Yogyakarta",
  "location": {
    "latitude": -7.7828,
    "longitude": 110.367
  },
  "radius": 5000,
  "count": 5,
  "places": [
    {
      "place_id": "ChIJN1t_tDeuEmsRUsoyG83frY4",
      "name": "Ramen Ya!",
      "address": "Jl. Malioboro No. 123, Yogyakarta",
      "latitude": -7.7829,
      "longitude": 110.3671,
      "rating": 4.5,
      "user_ratings_total": 256,
      "price_level": 2,
      "types": ["restaurant", "food", "point_of_interest"],
      "opening_hours": {
        "open_now": true,
        "weekday_text": [
          "Monday: 11:00 AM – 10:00 PM",
          "Tuesday: 11:00 AM – 10:00 PM",
          "..."
        ]
      },
      "phone_number": "+62 274 123456",
      "website": "https://www.ramenya.com",
      "maps_url": "https://www.google.com/maps/place/?q=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4",
      "embed_url": "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4",
      "directions_url": "https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4"
    }
  ]
}
```

#### 2. LLM Query (For Open WebUI)
Process natural language queries from LLM tools. This endpoint is designed to be called by Open WebUI as a custom tool.

**Endpoint**: `POST /api/llm/query`

**Request Body**:
```json
{
  "message": "Where can I find good coffee near Malioboro?",
  "latitude": -7.7828,
  "longitude": 110.3670,
  "radius": 3000
}
```

**Parameters**:
- `message` (required): Natural language query (3-500 characters)
- `latitude` (optional): User location latitude
- `longitude` (optional): User location longitude
- `radius` (optional): Search radius in meters

**Example Request**:
```bash
curl -X POST http://localhost:3000/api/llm/query \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Where can I get good coffee near Malioboro?"
  }'
```

**Example Response**:
```json
{
  "success": true,
  "query": {
    "original_message": "Where can I get good coffee near Malioboro?",
    "extracted_query": "good coffee",
    "location": {
      "latitude": -7.7828,
      "longitude": 110.367
    },
    "radius": 5000
  },
  "summary": "I found 8 places matching your request. The top recommendation is **Kopi Klotok** with a rating of 4.7 stars (342 reviews) located at Jl. Malioboro No. 45, Yogyakarta. It is currently open. \n\n📍 View on map: https://www.google.com/maps/place/?q=place_id:ChIJ...\n🧭 Get directions: https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJ...\n\nThere are 7 other options available in the full results.",
  "places_found": 8,
  "top_recommendation": {
    "name": "Kopi Klotok",
    "address": "Jl. Malioboro No. 45, Yogyakarta",
    "rating": 4.7,
    "embed_url": "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJ...",
    "maps_url": "https://www.google.com/maps/place/?q=place_id:ChIJ...",
    "directions_url": "https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJ..."
  },
  "all_places": [
    {
      "place_id": "ChIJ...",
      "name": "Kopi Klotok",
      "address": "Jl. Malioboro No. 45, Yogyakarta",
      "latitude": -7.7830,
      "longitude": 110.3665,
      "rating": 4.7,
      "user_ratings_total": 342,
      "maps_url": "https://www.google.com/maps/place/?q=place_id:ChIJ...",
      "embed_url": "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJ...",
      "directions_url": "https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJ..."
    }
  ]
}
```

#### 3. Get Place Details
Get detailed information about a specific place by its place_id.

**Endpoint**: `GET /api/places/:placeId`

**Example Request**:
```bash
curl http://localhost:3000/api/places/ChIJN1t_tDeuEmsRUsoyG83frY4
```

#### 4. Health Checks

- **Server Health**: `GET /health`
- **Places Service**: `GET /api/places/health`
- **LLM Service**: `GET /api/llm/health`

## 🤖 Open WebUI Integration

### Overview
This API is designed to work as an external tool for Open WebUI, allowing local LLMs to search Google Maps and provide interactive location results.

### Setup Instructions

1. **Install Open WebUI** (if not already installed):
```bash
docker run -d -p 8080:8080 \
  -v open-webui:/app/backend/data \
  --name open-webui \
  ghcr.io/open-webui/open-webui:main
```

2. **Start this backend API**:
```bash
npm run dev
```

3. **Configure the Tool in Open WebUI**:
   - Open Open WebUI at `http://localhost:8080`
   - Go to **Settings** → **Functions** or **Tools**
   - Click **"+ Add Function"**
   - Use the tool definition below

### Tool Definition for Open WebUI

```json
{
  "name": "google_maps_search",
  "description": "Search for places, restaurants, cafes, or any location using Google Maps. Returns interactive maps with directions.",
  "parameters": {
    "type": "object",
    "properties": {
      "message": {
        "type": "string",
        "description": "Natural language query from the user, e.g., 'Find a good ramen place near Tugu Yogyakarta'"
      },
      "latitude": {
        "type": "number",
        "description": "Optional: User's latitude for location-based search"
      },
      "longitude": {
        "type": "number",
        "description": "Optional: User's longitude for location-based search"
      }
    },
    "required": ["message"]
  },
  "endpoint": {
    "url": "http://localhost:3000/api/llm/query",
    "method": "POST",
    "headers": {
      "Content-Type": "application/json"
    }
  }
}
```

### Example LLM Prompt Template

Add this system prompt to help the LLM use the tool effectively:

```
You are a helpful assistant with access to Google Maps through a search tool. When users ask about places to visit, restaurants, cafes, or any location-related queries:

1. Use the google_maps_search tool with the user's query
2. Present the results in a friendly, conversational way
3. Always include:
   - The place name and address
   - Rating information if available
   - A clickable link to view on Google Maps
   - An embedded map if the platform supports it
4. If multiple results are found, suggest the top recommendation but mention that alternatives are available

Example interaction:
User: "Where can I find good ramen near Tugu Yogyakarta?"
You: [Use google_maps_search tool]
You: "I found several great ramen places near Tugu Yogyakarta! The top recommendation is **Ramen Ya!** with a 4.5-star rating. It's located at Jl. Malioboro No. 123. 

[Embed map here using embed_url]

📍 [View on Google Maps](maps_url)
🧭 [Get Directions](directions_url)

Would you like to see other options or get more details about this place?"
```

### How It Works

1. **User Query**: User asks LLM "Where can I find coffee shops near Malioboro?"
2. **LLM Decision**: LLM recognizes this as a location query and calls the `google_maps_search` tool
3. **API Call**: Open WebUI sends POST request to `/api/llm/query` with the message
4. **Backend Processing**:
   - Extracts search intent ("coffee shops")
   - Calls Google Maps Places API
   - Generates embed URLs and direct links
   - Returns structured results
5. **LLM Response**: LLM formats the results into a natural language response with interactive maps
6. **User Experience**: User sees a friendly response with clickable maps and directions

## 🔐 Security Best Practices

### Implemented Security Features

1. **API Key Protection**:
   - API key stored in environment variables (never committed to git)
   - `.env` file excluded via `.gitignore`
   - Key rotation supported through environment variables

2. **Rate Limiting**:
   - Default: 30 requests per minute per IP
   - Configurable through environment variables
   - Prevents API abuse and protects Google Maps quota

3. **Input Validation**:
   - All inputs validated using Joi schemas
   - SQL injection protection (though we don't use SQL)
   - XSS prevention through input sanitization

4. **HTTP Security**:
   - Helmet.js for security headers
   - CORS configuration
   - Request size limits

5. **Error Handling**:
   - Sensitive information never exposed in error messages
   - Stack traces only in development mode
   - Comprehensive logging for debugging

### Recommended Additional Security

For production deployment:

1. **API Key Restrictions** (Google Cloud Console):
   - Set HTTP referrer restrictions
   - Set IP address restrictions
   - Enable only required APIs

2. **HTTPS/TLS**:
   - Deploy behind HTTPS reverse proxy (nginx, Cloudflare)
   - Use Let's Encrypt for free SSL certificates

3. **Authentication** (if needed):
   - Add JWT authentication for sensitive endpoints
   - Implement API key authentication for Open WebUI

4. **Monitoring**:
   - Set up Google Cloud monitoring for API usage
   - Monitor logs for suspicious activity
   - Set up alerts for quota limits

## 📊 Google Maps API Usage & Costs

### Free Tier
Google provides $200 free credit per month, which includes:
- **Places API (Text Search)**: $32 per 1,000 requests → ~6,250 free requests/month
- **Places API (Nearby Search)**: $32 per 1,000 requests
- **Maps Embed API**: Free (no charge for embed views)
- **Geocoding API**: $5 per 1,000 requests → ~40,000 free requests/month

### Usage Limits Configuration
The application implements several controls:

```javascript
// In .env
MAX_SEARCH_RESULTS=10        // Limit results per query
DEFAULT_SEARCH_RADIUS=5000   // Limit search area
RATE_LIMIT_MAX_REQUESTS=30   // Limit requests per minute
```

### Monitoring Usage
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Navigate to "APIs & Services" → "Dashboard"
4. View usage metrics and set up billing alerts

## 🧪 Testing

### Run Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Manual Testing Examples

**Test 1: Search for restaurants**
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{"query": "Italian restaurant", "latitude": -7.7828, "longitude": 110.3670}'
```

**Test 2: Natural language query**
```bash
curl -X POST http://localhost:3000/api/llm/query \
  -H "Content-Type: application/json" \
  -d '{"message": "Find me a cozy cafe with wifi for working"}'
```

**Test 3: Invalid input (should return validation error)**
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{"query": "x"}'
```

**Test 4: Rate limiting (send 35+ requests quickly)**
```bash
for i in {1..35}; do
  curl -X POST http://localhost:3000/api/places/search \
    -H "Content-Type: application/json" \
    -d '{"query": "test"}' &
done
```

## 📝 Assumptions & Design Decisions

### Assumptions

1. **Default Location**: 
   - Configured for Yogyakarta, Indonesia (Tugu Monument: -7.7828, 110.3670)
   - Users can override with custom coordinates
   - Suitable for local LLM deployment in specific regions

2. **Search Strategy**:
   - Primary: Text Search API (more flexible for natural language)
   - Results limited to 10 places to manage API costs
   - Default 5km radius provides good urban coverage

3. **LLM Integration**:
   - Designed for Open WebUI but compatible with any HTTP-capable LLM framework
   - Simple intent extraction (production would use NLP services)
   - Assumes LLM handles conversation context and follow-up questions

4. **API Key Security**:
   - Single API key for simplicity (production might use per-user keys)
   - Rate limiting protects against accidental abuse
   - Assumes deployment in trusted network environment

### Design Decisions

1. **ES Modules**: 
   - Modern JavaScript standard
   - Better IDE support and tree-shaking
   - Native Node.js 18+ support

2. **Service Layer Pattern**:
   - Separates business logic from HTTP handling
   - Easier to test and maintain
   - Reusable across different controllers

3. **Joi Validation**:
   - Declarative schema definition
   - Comprehensive error messages
   - Type coercion and defaults

4. **Winston Logging**:
   - Structured logging for production
   - Multiple transports (console, file)
   - Log rotation for disk management

5. **Error Handling Strategy**:
   - Custom HttpError class for operational errors
   - Global error handler for consistency
   - Development vs. production error details

## 🐛 Troubleshooting

### Common Issues

**1. "GOOGLE_MAPS_API_KEY is required"**
- Solution: Create `.env` file from `.env.example` and add your API key

**2. "Google Maps API error: REQUEST_DENIED"**
- Solution: Check that APIs are enabled in Google Cloud Console
- Verify API key restrictions aren't blocking your requests

**3. "RATE_LIMIT_EXCEEDED"**
- Solution: Wait 1 minute or adjust rate limits in `.env`

**4. "ZERO_RESULTS" / No places found**
- Solution: Adjust search radius, check coordinates, or modify query

**5. Port already in use**
- Solution: Change PORT in `.env` or stop other process:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill
```

### Debug Mode

Enable detailed logging:
```env
LOG_LEVEL=debug
NODE_ENV=development
```

View logs:
```bash
# Windows
type logs\combined.log

# Linux/Mac
tail -f logs/combined.log
```

## 📚 Additional Resources

- [Google Maps Platform Documentation](https://developers.google.com/maps/documentation)
- [Places API Documentation](https://developers.google.com/maps/documentation/places/web-service)
- [Open WebUI Documentation](https://docs.openwebui.com/)
- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)

## 📄 License

MIT License - Feel free to use this code for learning and development.

## 👨‍💻 Development

### Code Style
- ES Modules with modern JavaScript features
- Async/await for asynchronous operations
- Descriptive variable and function names
- Comprehensive JSDoc comments

### Contributing
This is a coding test project, but improvements are welcome:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

---

**Built with ❤️ for the LLM + Maps integration coding challenge**
