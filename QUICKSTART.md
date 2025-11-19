# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies (1 minute)

```powershell
cd "d:\Perkuliahan saya\project saya\Tes LLM AI"
npm install
```

### Step 2: Get Google Maps API Key (2 minutes)

1. Go to https://console.cloud.google.com/
2. Create a new project or select existing
3. Enable **Places API** and **Maps Embed API**
4. Create credentials → API Key
5. Copy the API key

### Step 3: Configure Environment (1 minute)

```powershell
# Copy example file
cp .env.example .env

# Edit with your API key (use notepad or any editor)
notepad .env
```

Replace `your_google_maps_api_key_here` with your actual API key.

### Step 4: Start the Server (30 seconds)

```powershell
npm run dev
```

You should see:
```
🚀 Server started successfully
📍 Environment: development
🌐 Server running on http://localhost:3000
```

### Step 5: Test the API (30 seconds)

Open a new terminal and try:

```powershell
# Test 1: Server health
curl http://localhost:3000/health

# Test 2: Search for places
curl -X POST http://localhost:3000/api/places/search `
  -H "Content-Type: application/json" `
  -d '{\"query\": \"coffee shop\", \"latitude\": -7.7828, \"longitude\": 110.3670}'

# Test 3: LLM query
curl -X POST http://localhost:3000/api/llm/query `
  -H "Content-Type: application/json" `
  -d '{\"message\": \"Where can I find good ramen near Tugu Yogyakarta?\"}'
```

## ✅ You're Ready!

The API is now running and ready to integrate with Open WebUI or any LLM framework.

## 📖 Next Steps

1. **Integrate with Open WebUI**: See `OPENWEBUI_INTEGRATION.md`
2. **View API Examples**: See `API_EXAMPLES.md`
3. **Read Full Documentation**: See `README.md`
4. **Run Tests**: `npm test`

## 🎯 Test Endpoints

**Places Search:**
- URL: http://localhost:3000/api/places/search
- Method: POST
- Body: `{"query": "restaurant"}`

**LLM Query:**
- URL: http://localhost:3000/api/llm/query
- Method: POST
- Body: `{"message": "Find coffee shops"}`

## 🐛 Troubleshooting

**Issue**: `GOOGLE_MAPS_API_KEY is required`
- **Fix**: Edit `.env` file and add your API key

**Issue**: `Port 3000 already in use`
- **Fix**: Change `PORT=3001` in `.env` file

**Issue**: `REQUEST_DENIED` from Google Maps
- **Fix**: Enable Places API in Google Cloud Console

**Issue**: No places found
- **Fix**: Try a different search query or increase radius

## 📞 Need Help?

Check the full documentation:
- `README.md` - Complete documentation
- `API_EXAMPLES.md` - Example requests/responses
- `PROJECT_SUMMARY.md` - Project overview
- `OPENWEBUI_INTEGRATION.md` - LLM integration

## 🎉 Success!

You now have a working LLM-powered Google Maps search API!

Test it with Open WebUI or any HTTP client. Happy coding! 🚀
