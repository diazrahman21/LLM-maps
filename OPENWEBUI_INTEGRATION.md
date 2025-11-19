# Open WebUI Tool Configuration

## Complete Tool Definition

To integrate this API with Open WebUI, create a new function/tool with the following configuration:

### Method 1: Using Open WebUI Functions UI

1. Navigate to **Settings** → **Functions** in Open WebUI
2. Click **"+ New Function"**
3. Paste the following code:

```python
"""
Google Maps Search Tool
Search for places, restaurants, and locations using Google Maps API
"""

import requests
import json
from typing import Optional

class Tools:
    def __init__(self):
        self.api_base_url = "http://localhost:3000/api/llm"
    
    def search_google_maps(
        self,
        message: str,
        latitude: Optional[float] = None,
        longitude: Optional[float] = None,
        __user__: dict = {}
    ) -> str:
        """
        Search for places on Google Maps
        
        :param message: Natural language search query
        :param latitude: Optional user latitude
        :param longitude: Optional user longitude
        :return: Formatted search results
        """
        
        payload = {"message": message}
        
        if latitude is not None:
            payload["latitude"] = latitude
        if longitude is not None:
            payload["longitude"] = longitude
        
        try:
            response = requests.post(
                f"{self.api_base_url}/query",
                json=payload,
                headers={"Content-Type": "application/json"},
                timeout=15
            )
            response.raise_for_status()
            data = response.json()
            
            if not data.get("success"):
                return "❌ Search failed. Please try again."
            
            # Format response
            result = f"## 📍 Google Maps Search Results\n\n"
            result += f"{data['summary']}\n\n"
            
            if data.get('top_recommendation'):
                top = data['top_recommendation']
                result += f"### 🌟 Top Recommendation\n"
                result += f"**{top['name']}** - {top['address']}\n"
                if top.get('rating'):
                    result += f"⭐ {top['rating']}/5\n"
                result += f"[View on Maps]({top['maps_url']})\n\n"
            
            return result
            
        except Exception as e:
            return f"❌ Error: {str(e)}"
```

### Method 2: JSON Configuration

```json
{
  "name": "search_google_maps",
  "description": "Search for places using Google Maps",
  "parameters": {
    "type": "object",
    "properties": {
      "message": {
        "type": "string",
        "description": "Search query"
      }
    },
    "required": ["message"]
  }
}
```

## System Prompt

```
You have access to Google Maps search. When users ask about places to visit, eat, or locations, use the search_google_maps function. Present results in a friendly way with maps and directions links.
```

## Testing

**User**: "Where can I find good coffee near Malioboro?"
**LLM**: [Calls tool and formats results]
