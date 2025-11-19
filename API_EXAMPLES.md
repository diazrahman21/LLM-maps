# API Request & Response Examples

This document provides real-world examples of API requests and responses.

## Table of Contents
- [Places Search API](#places-search-api)
- [LLM Query API](#llm-query-api)
- [Error Responses](#error-responses)

---

## Places Search API

### Example 1: Basic Restaurant Search

**Request:**
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "ramen restaurant",
    "latitude": -7.7828,
    "longitude": 110.3670,
    "radius": 5000
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "query": "ramen restaurant",
  "location": {
    "latitude": -7.7828,
    "longitude": 110.367
  },
  "radius": 5000,
  "count": 3,
  "places": [
    {
      "place_id": "ChIJN1t_tDeuEmsRUsoyG83frY4",
      "name": "Ramen Ya! Malioboro",
      "address": "Jl. Malioboro No. 123, Gedong Tengen, Yogyakarta City, Special Region of Yogyakarta 55112",
      "latitude": -7.7829,
      "longitude": 110.3671,
      "rating": 4.5,
      "user_ratings_total": 256,
      "price_level": 2,
      "types": [
        "restaurant",
        "food",
        "point_of_interest",
        "establishment"
      ],
      "opening_hours": {
        "open_now": true,
        "weekday_text": [
          "Monday: 11:00 AM – 10:00 PM",
          "Tuesday: 11:00 AM – 10:00 PM",
          "Wednesday: 11:00 AM – 10:00 PM",
          "Thursday: 11:00 AM – 10:00 PM",
          "Friday: 11:00 AM – 11:00 PM",
          "Saturday: 11:00 AM – 11:00 PM",
          "Sunday: 11:00 AM – 10:00 PM"
        ]
      },
      "phone_number": "+62 274 123456",
      "website": "https://www.ramenya-malioboro.com",
      "maps_url": "https://www.google.com/maps/place/?q=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4",
      "embed_url": "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4",
      "directions_url": "https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4"
    },
    {
      "place_id": "ChIJ123ABC456DEF789GHI",
      "name": "Tokyo Ramen House",
      "address": "Jl. Dagen No. 45, Yogyakarta",
      "latitude": -7.7850,
      "longitude": 110.3680,
      "rating": 4.3,
      "user_ratings_total": 128,
      "price_level": 2,
      "types": [
        "restaurant",
        "food"
      ],
      "opening_hours": {
        "open_now": false,
        "weekday_text": []
      },
      "phone_number": null,
      "website": null,
      "maps_url": "https://www.google.com/maps/place/?q=place_id:ChIJ123ABC456DEF789GHI",
      "embed_url": "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJ123ABC456DEF789GHI",
      "directions_url": "https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJ123ABC456DEF789GHI"
    }
  ]
}
```

### Example 2: Coffee Shop Search with Default Location

**Request:**
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "coffee shop with wifi"
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "query": "coffee shop with wifi",
  "location": {
    "latitude": -7.7828,
    "longitude": 110.367
  },
  "radius": 5000,
  "count": 10,
  "places": [
    {
      "place_id": "ChIJ456XYZ789ABC",
      "name": "Kopi Klotok Malioboro",
      "address": "Jl. Malioboro No. 45, Yogyakarta",
      "latitude": -7.7830,
      "longitude": 110.3665,
      "rating": 4.7,
      "user_ratings_total": 542,
      "price_level": 1,
      "types": [
        "cafe",
        "food",
        "store"
      ],
      "opening_hours": {
        "open_now": true,
        "weekday_text": [
          "Monday: 7:00 AM – 11:00 PM",
          "Tuesday: 7:00 AM – 11:00 PM",
          "Wednesday: 7:00 AM – 11:00 PM",
          "Thursday: 7:00 AM – 11:00 PM",
          "Friday: 7:00 AM – 11:00 PM",
          "Saturday: 7:00 AM – 11:00 PM",
          "Sunday: 7:00 AM – 11:00 PM"
        ]
      },
      "phone_number": "+62 274 555123",
      "website": "https://kopiklotok.id",
      "maps_url": "https://www.google.com/maps/place/?q=place_id:ChIJ456XYZ789ABC",
      "embed_url": "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJ456XYZ789ABC",
      "directions_url": "https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJ456XYZ789ABC"
    }
  ]
}
```

---

## LLM Query API

### Example 1: Natural Language Restaurant Query

**Request:**
```bash
curl -X POST http://localhost:3000/api/llm/query \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Where can I find good ramen near Tugu Yogyakarta?"
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "query": {
    "original_message": "Where can I find good ramen near Tugu Yogyakarta?",
    "extracted_query": "good ramen",
    "location": {
      "latitude": -7.7828,
      "longitude": 110.367
    },
    "radius": 5000
  },
  "summary": "I found 5 places matching your request. The top recommendation is **Ramen Ya! Malioboro** with a rating of 4.5 stars (256 reviews) located at Jl. Malioboro No. 123, Gedong Tengen, Yogyakarta City, Special Region of Yogyakarta 55112. It is currently open. \n\n📍 View on map: https://www.google.com/maps/place/?q=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4\n🧭 Get directions: https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4\n\nThere are 4 other options available in the full results.",
  "places_found": 5,
  "top_recommendation": {
    "name": "Ramen Ya! Malioboro",
    "address": "Jl. Malioboro No. 123, Gedong Tengen, Yogyakarta City, Special Region of Yogyakarta 55112",
    "rating": 4.5,
    "embed_url": "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4",
    "maps_url": "https://www.google.com/maps/place/?q=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4",
    "directions_url": "https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4"
  },
  "all_places": [
    {
      "place_id": "ChIJN1t_tDeuEmsRUsoyG83frY4",
      "name": "Ramen Ya! Malioboro",
      "address": "Jl. Malioboro No. 123, Gedong Tengen, Yogyakarta City",
      "latitude": -7.7829,
      "longitude": 110.3671,
      "rating": 4.5,
      "user_ratings_total": 256,
      "price_level": 2,
      "types": ["restaurant", "food"],
      "opening_hours": {
        "open_now": true,
        "weekday_text": ["Monday: 11:00 AM – 10:00 PM"]
      },
      "phone_number": "+62 274 123456",
      "website": "https://www.ramenya-malioboro.com",
      "maps_url": "https://www.google.com/maps/place/?q=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4",
      "embed_url": "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4",
      "directions_url": "https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJN1t_tDeuEmsRUsoyG83frY4"
    }
  ]
}
```

### Example 2: Specific Location Query

**Request:**
```bash
curl -X POST http://localhost:3000/api/llm/query \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Find me a cozy cafe for working",
    "latitude": -7.7950,
    "longitude": 110.3690,
    "radius": 2000
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "query": {
    "original_message": "Find me a cozy cafe for working",
    "extracted_query": "cozy cafe for working",
    "location": {
      "latitude": -7.795,
      "longitude": 110.369
    },
    "radius": 2000
  },
  "summary": "I found 8 places matching your request. The top recommendation is **WorkSpace Cafe** with a rating of 4.6 stars (189 reviews) located at Jl. Prawirotaman No. 12, Yogyakarta. It is currently open. \n\n📍 View on map: https://www.google.com/maps/place/?q=place_id:ChIJABC123DEF456\n🧭 Get directions: https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJABC123DEF456\n\nThere are 7 other options available in the full results.",
  "places_found": 8,
  "top_recommendation": {
    "name": "WorkSpace Cafe",
    "address": "Jl. Prawirotaman No. 12, Yogyakarta",
    "rating": 4.6,
    "embed_url": "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJABC123DEF456",
    "maps_url": "https://www.google.com/maps/place/?q=place_id:ChIJABC123DEF456",
    "directions_url": "https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJABC123DEF456"
  },
  "all_places": [
    {
      "place_id": "ChIJABC123DEF456",
      "name": "WorkSpace Cafe",
      "address": "Jl. Prawirotaman No. 12, Yogyakarta",
      "latitude": -7.7955,
      "longitude": 110.3695,
      "rating": 4.6,
      "user_ratings_total": 189,
      "maps_url": "https://www.google.com/maps/place/?q=place_id:ChIJABC123DEF456",
      "embed_url": "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:ChIJABC123DEF456",
      "directions_url": "https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJABC123DEF456"
    }
  ]
}
```

### Example 3: No Results Found

**Request:**
```bash
curl -X POST http://localhost:3000/api/llm/query \
  -H "Content-Type: application/json" \
  -d '{
    "message": "underwater restaurant in Yogyakarta"
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "query": {
    "original_message": "underwater restaurant in Yogyakarta",
    "extracted_query": "underwater restaurant",
    "location": {
      "latitude": -7.7828,
      "longitude": 110.367
    },
    "radius": 5000
  },
  "summary": "I couldn't find any places matching your request: \"underwater restaurant in Yogyakarta\". Try adjusting your search query or location.",
  "places_found": 0,
  "top_recommendation": null,
  "all_places": []
}
```

---

## Error Responses

### Example 1: Validation Error (Missing Required Field)

**Request:**
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{
    "latitude": -7.7828,
    "longitude": 110.3670
  }'
```

**Response (400 Bad Request):**
```json
{
  "code": "BAD_REQUEST",
  "message": "Request validation failed",
  "details": [
    {
      "field": "query",
      "message": "Query is required",
      "type": "any.required"
    }
  ]
}
```

### Example 2: Validation Error (Invalid Data Type)

**Request:**
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "cafe",
    "latitude": "invalid",
    "longitude": 110.3670
  }'
```

**Response (400 Bad Request):**
```json
{
  "code": "BAD_REQUEST",
  "message": "Request validation failed",
  "details": [
    {
      "field": "latitude",
      "message": "\"latitude\" must be a number",
      "type": "number.base"
    }
  ]
}
```

### Example 3: Validation Error (Out of Range)

**Request:**
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "restaurant",
    "latitude": -7.7828,
    "longitude": 110.3670,
    "radius": 100000
  }'
```

**Response (400 Bad Request):**
```json
{
  "code": "BAD_REQUEST",
  "message": "Request validation failed",
  "details": [
    {
      "field": "radius",
      "message": "Radius must not exceed 50000 meters (50km)",
      "type": "number.max"
    }
  ]
}
```

### Example 4: Rate Limit Exceeded

**Request:** (After exceeding 30 requests/minute)
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{"query": "test"}'
```

**Response (429 Too Many Requests):**
```json
{
  "code": "RATE_LIMIT_EXCEEDED",
  "message": "Too many requests from this IP, please try again later.",
  "retryAfter": 60
}
```

### Example 5: Google Maps API Error

**Request:** (With invalid/expired API key)
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "restaurant"
  }'
```

**Response (503 Service Unavailable):**
```json
{
  "code": "SERVICE_UNAVAILABLE",
  "message": "Google Maps API error: REQUEST_DENIED"
}
```

### Example 6: Route Not Found

**Request:**
```bash
curl -X GET http://localhost:3000/api/invalid-endpoint
```

**Response (404 Not Found):**
```json
{
  "code": "NOT_FOUND",
  "message": "Route GET /api/invalid-endpoint not found"
}
```

### Example 7: Invalid JSON

**Request:**
```bash
curl -X POST http://localhost:3000/api/places/search \
  -H "Content-Type: application/json" \
  -d '{invalid json}'
```

**Response (400 Bad Request):**
```json
{
  "code": "BAD_REQUEST",
  "message": "Invalid JSON in request body"
}
```

---

## Example LLM Conversation

Here's how a complete interaction might look when using this API with Open WebUI:

**User:** "I'm visiting Yogyakarta tomorrow. Where can I get good coffee near Malioboro?"

**LLM (internal):** [Calls `POST /api/llm/query` with message: "good coffee near Malioboro"]

**LLM (response to user):**
"Great! I found several excellent coffee shops near Malioboro for you! ☕

The top recommendation is **Kopi Klotok Malioboro** with an impressive 4.7-star rating based on 542 reviews. It's located at Jl. Malioboro No. 45, and it's currently open (7:00 AM – 11:00 PM).

[Embedded Google Map showing location]

📍 [View on Google Maps](https://www.google.com/maps/place/?q=place_id:ChIJ456XYZ789ABC)
🧭 [Get Directions](https://www.google.com/maps/dir/?api=1&destination=place_id:ChIJ456XYZ789ABC)

I also found 9 other great coffee shops in the area. Would you like to see more options, or do you need any other recommendations for your Yogyakarta visit?"

---

## Using with Different HTTP Clients

### Using JavaScript Fetch

```javascript
const response = await fetch('http://localhost:3000/api/llm/query', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    message: 'Find me a good restaurant',
  }),
});

const data = await response.json();
console.log(data);
```

### Using Python Requests

```python
import requests

response = requests.post(
    'http://localhost:3000/api/llm/query',
    json={'message': 'Find me a good restaurant'}
)

data = response.json()
print(data)
```

### Using PowerShell

```powershell
$body = @{
    message = "Find me a good restaurant"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri 'http://localhost:3000/api/llm/query' `
    -Method Post `
    -ContentType 'application/json' `
    -Body $body

$response | ConvertTo-Json -Depth 10
```
