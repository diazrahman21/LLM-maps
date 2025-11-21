"""
title: Google Maps Search with Embedded Maps
author: diazrahman21
description: Search places and display embedded Google Maps in chat
version: 3.1.0
required_open_webui_version: 0.3.0
"""

import requests
import json
import os
from typing import Optional
from pydantic import BaseModel, Field

class Tools:
    class Valves(BaseModel):
        ENABLE_TOOL_FORCING: bool = Field(
            default=True,
            description="Force LLM to use tool for location/place queries"
        )
        SYSTEM_PROMPT_ADDITION: str = Field(
            default="CRITICAL: When user asks about finding, searching, or locating ANY place, restaurant, cafe, shop, tourist attraction, or location, you MUST use the search_google_maps tool. DO NOT answer without calling the tool first. Examples requiring tool use: 'find restaurant', 'where to eat', 'show me cafes', 'search for hotels', 'ramen near me', 'tourist attractions'.",
            description="Additional system prompt to force tool usage"
        )
    
    def __init__(self):
        # Use host.docker.internal to access localhost from inside Docker container
        self.api_url = "http://host.docker.internal:3000/api/llm/query"
        # For non-Docker setup, use: self.api_url = "http://localhost:3000/api/llm/query"
        self.valves = self.Valves()
    
    def search_google_maps(
        self,
        query: str,
        latitude: Optional[float] = None,
        longitude: Optional[float] = None,
        __user__: dict = {}
    ) -> str:
        """
        MANDATORY TOOL: Search for restaurants, cafes, tourist places, or ANY location using Google Maps API.
        
        YOU MUST USE THIS TOOL when user asks about:
        - Finding ANY place/location (find, search, where, show me, locate)
        - Restaurants, cafes, shops, hotels, tourist attractions
        - Food places (ramen, sushi, pizza, bakso, etc.)
        - "near", "around", "in", "at" any location
        - Directions, maps, or place recommendations
        
        DO NOT answer these questions without calling this tool first!
        
        REQUIRED EXAMPLES - ALWAYS use tool for queries like:
        - "Find ramen restaurant near Tugu" → USE TOOL
        - "Where can I eat sushi in Yogyakarta?" → USE TOOL
        - "Show me cafes around Malioboro" → USE TOOL
        - "I want Italian restaurant" → USE TOOL
        - "Search for tourist attractions" → USE TOOL
        - "ramen near me" → USE TOOL
        - "tempat makan di Jogja" → USE TOOL
        
        :param query: REQUIRED - The complete search query including what to find and where (e.g., "ramen restaurant near Tugu Yogyakarta", "coffee shops in Malioboro", "tourist attractions Yogyakarta")
        :param latitude: Optional - User's latitude for precise location-based search (default: Yogyakarta center)
        :param longitude: Optional - User's longitude for precise location-based search (default: Yogyakarta center)
        :return: Formatted search results with ratings, addresses, map images and clickable Google Maps links
        """
        
        try:
            # Prepare request payload
            payload = {"message": query}
            if latitude is not None and longitude is not None:
                payload["latitude"] = latitude
                payload["longitude"] = longitude
            
            # Call backend API
            response = requests.post(
                self.api_url,
                json=payload,
                headers={"Content-Type": "application/json"},
                timeout=30
            )
            
            if response.status_code != 200:
                return f"ERROR: API Error - Server returned status {response.status_code}"
            
            data = response.json()
            
            if not data.get('success'):
                return f"ERROR: Search failed - {data.get('message', 'Unknown error occurred')}"
            
            # Build formatted response with embedded map
            result = "## Google Maps Search Results\n\n"
            result += f"**Query:** {query}\n"
            result += f"**Found:** {data.get('places_found', 0)} places\n\n"
            
            # Top Recommendation with Embedded Map
            if data.get('top_recommendation'):
                top = data['top_recommendation']
                result += "### Top Recommendation\n\n"
                result += f"**{top['name']}**\n\n"
                
                if top.get('rating'):
                    rating_stars = "*" * int(top['rating'])
                    result += f"**Rating:** {rating_stars} {top['rating']}/5.0"
                    if top.get('user_ratings_total'):
                        result += f" ({top['user_ratings_total']} reviews)"
                    result += "\n\n"
                
                result += f"**Address:** {top['address']}\n\n"
                
                if top.get('phone_number'):
                    result += f"**Phone:** {top['phone_number']}\n\n"
                
                # Use static map image instead of iframe (Open WebUI may not render iframe)
                if top.get('latitude') and top.get('longitude'):
                    # Google Static Maps API image - this will display in chat
                    # Note: API key should be obtained from backend or environment variables
                    # Do not hardcode API keys in frontend tools
                    if top.get('maps_api_key'):
                        img_url = f"https://maps.googleapis.com/maps/api/staticmap?center={top['latitude']},{top['longitude']}&zoom=15&size=600x400&markers=color:red%7C{top['latitude']},{top['longitude']}&key={top['maps_api_key']}"
                        result += f"![Map Preview]({img_url})\n\n"
                
                # Action buttons
                result += f"[View on Google Maps]({top['maps_url']}) | "
                result += f"[Get Directions]({top['directions_url']}) | "
                result += f"[Open Embedded Map]({top['embed_url']})\n\n"
                result += "---\n\n"
            
            # Other Places
            all_places = data.get('all_places', [])
            if len(all_places) > 1:
                result += "### Other Great Options\n\n"
                
                for i, place in enumerate(all_places[1:6], 2):  # Show up to 5 more places
                    result += f"**{i}. {place['name']}**\n"
                    
                    if place.get('rating'):
                        result += f"* {place['rating']}/5"
                        if place.get('user_ratings_total'):
                            result += f" ({place['user_ratings_total']} reviews)"
                        result += "\n"
                    
                    result += f"{place['address']}\n"
                    result += f"[View on Maps]({place['maps_url']}) | [Directions]({place['directions_url']})\n\n"
            
            return result
            
        except requests.exceptions.Timeout:
            return "ERROR: Request timeout. The backend server might be slow or unresponsive."
        
        except requests.exceptions.ConnectionError:
            return "ERROR: Cannot connect to backend API. Please ensure:\n1. Backend server is running on port 3000\n2. If using Docker, make sure host.docker.internal is accessible"
        
        except Exception as e:
            return f"ERROR: Unexpected error: {str(e)}"
