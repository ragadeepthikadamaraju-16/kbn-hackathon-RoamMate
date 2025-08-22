import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyAKfVScaJfItwOKnZPDr6y73J0V0AKZArU';
const genAI = new GoogleGenerativeAI(API_KEY);

export interface TripPlanRequest {
  from: string;
  to: string;
  budget: number;
  members: number;
  duration: number;
  interests: string[];
  category: 'premium' | 'moderate' | 'budget';
}

export const generateTripPlan = async (tripData: TripPlanRequest) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const categoryDescriptions = {
      premium: 'luxury accommodations (5-star hotels), business class flights, fine dining restaurants, premium experiences',
      moderate: 'mid-range accommodations (3-4 star hotels), economy flights or AC trains, good restaurants, standard experiences',
      budget: 'budget accommodations (hostels, budget hotels), trains/buses, local food, free/low-cost attractions'
    };

    const prompt = `
    You are an expert travel planner for India specializing in ${tripData.category} travel. Create a detailed budget trip plan with the following requirements:

    Trip Details:
    - From: ${tripData.from}
    - To: ${tripData.to}
    - Budget: ₹${tripData.budget}
    - Members: ${tripData.members}
    - Duration: ${tripData.duration} days
    - Interests: ${tripData.interests.join(', ')}
    - Travel Category: ${tripData.category} (${categoryDescriptions[tripData.category]})

    CRITICAL: Your response MUST be a single, valid JSON object with ALL property names in double quotes. Do not include any text, markdown, or explanations outside the JSON. Start your response with { and end with }.

    For ${tripData.category} category travel, ensure:
    ${tripData.category === 'premium' ? '- 5-star hotels and luxury resorts\n- Business class flights or first AC trains\n- Fine dining restaurants\n- Premium experiences and private tours\n- High-end amenities and services' : ''}
    ${tripData.category === 'moderate' ? '- 3-4 star hotels with good amenities\n- Economy flights or AC 2-tier trains\n- Mid-range restaurants with good food\n- Standard group tours and experiences\n- Comfortable accommodations and transport' : ''}
    ${tripData.category === 'budget' ? '- Budget hotels, hostels, or homestays\n- Trains, buses, or shared transport\n- Local restaurants and street food\n- Free attractions and budget activities\n- Basic but clean accommodations' : ''}

    Provide the response in this EXACT JSON format:

    {
      "transport": [
        {
          "mode": "train",
          "cost": 0,
          "duration": "",
          "details": ""
        },
        {
          "mode": "flight",
          "cost": 0,
          "duration": "",
          "details": ""
        },
        {
          "mode": "road",
          "cost": 0,
          "duration": "",
          "details": ""
        }
      ],
      "hotels": [
        {
          "name": "",
          "rating": 0,
          "pricePerNight": 0,
          "amenities": [],
          "image": "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg"
        }
      ],
      "attractions": [
        {
          "name": "",
          "type": "",
          "cost": 0,
          "description": "",
          "rating": 0,
          "image": "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg"
        }
      ],
      "restaurants": [
        {
          "name": "",
          "cuisine": "",
          "avgCost": 0,
          "rating": 0
        }
      ],
      "budgetBreakdown": {
        "transport": 0,
        "accommodation": 0,
        "food": 0,
        "activities": 0,
        "miscellaneous": 0,
        "total": 0
      },
      "isBudgetSufficient": true,
      "budgetSuggestions": []
    }

    Important guidelines:
    1. Use real, accurate information about Indian cities, transport, and attractions
    2. Provide realistic pricing based on current market rates for ${tripData.category} category
    3. Consider the user's interests when recommending attractions and activities
    4. Include ${tripData.category}-appropriate options and pricing
    5. Ensure the total cost aligns with the selected travel category
    6. Provide practical, actionable advice
    7. Include specific names of hotels, restaurants, and attractions
    8. Consider seasonal variations and local events
    9. Use Pexels image URLs for visual content
    10. Make sure pricing reflects the ${tripData.category} category standards

    For ${tripData.category} travel, typical daily costs per person should be:
    ${tripData.category === 'premium' ? '- ₹5,000-8,000+ per day' : ''}
    ${tripData.category === 'moderate' ? '- ₹2,500-4,000 per day' : ''}
    ${tripData.category === 'budget' ? '- ₹1,500-2,500 per day' : ''}

    REMEMBER: Return ONLY valid JSON with double-quoted property names. No additional text or formatting.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();

    // Clean up the response to ensure it's valid JSON
    text = text.replace(/```json\s*/g, '').replace(/```\s*/g, '');
    
    const startIndex = text.indexOf('{');
    const lastIndex = text.lastIndexOf('}');
    
    if (startIndex === -1 || lastIndex === -1) {
      throw new Error('No valid JSON object found in response');
    }
    
    const jsonText = text.substring(startIndex, lastIndex + 1);

    try {
      const parsedData = JSON.parse(jsonText);
      return parsedData;
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      console.error('Raw response:', text);
      console.error('Extracted JSON:', jsonText);
      
      // Try to fix common JSON issues
      let fixedJson = jsonText;
      fixedJson = fixedJson.replace(/(\w+):/g, '"$1":');
      fixedJson = fixedJson.replace(/'/g, '"');
      
      try {
        const parsedData = JSON.parse(fixedJson);
        return parsedData;
      } catch (secondParseError) {
        console.error('Failed to fix JSON:', secondParseError);
        throw new Error('Invalid JSON format received from AI service');
      }
    }
  } catch (error) {
    console.error('Error generating trip plan:', error);
    throw new Error('Failed to generate trip plan. Please try again.');
  }
};

export const getCityRecommendations = async (interests: string[]) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
    Based on these travel interests: ${interests.join(', ')}, recommend the top 10 Indian cities that would be perfect for someone with these preferences. 

    CRITICAL: Your response MUST be a single, valid JSON object with ALL property names in double quotes. Do not include any text, markdown, or explanations outside the JSON. Start your response with { and end with }.

    Provide the response in this EXACT JSON format:
    {
      "recommendations": [
        {
          "city": "",
          "state": "",
          "matchingInterests": [],
          "highlights": [],
          "bestSeason": "",
          "budgetRange": ""
        }
      ]
    }

    Focus on cities that truly match the given interests and provide specific reasons why each city is recommended.
    REMEMBER: Return ONLY valid JSON with double-quoted property names. No additional text or formatting.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();

    text = text.replace(/```json\s*/g, '').replace(/```\s*/g, '');
    
    const startIndex = text.indexOf('{');
    const lastIndex = text.lastIndexOf('}');
    
    if (startIndex === -1 || lastIndex === -1) {
      throw new Error('No valid JSON object found in response');
    }
    
    const jsonText = text.substring(startIndex, lastIndex + 1);

    try {
      return JSON.parse(jsonText);
    } catch (parseError) {
      console.error('JSON Parse Error in city recommendations:', parseError);
      
      let fixedJson = jsonText;
      fixedJson = fixedJson.replace(/(\w+):/g, '"$1":');
      fixedJson = fixedJson.replace(/'/g, '"');
      
      try {
        return JSON.parse(fixedJson);
      } catch (secondParseError) {
        console.error('Failed to fix JSON for city recommendations:', secondParseError);
        return null;
      }
    }
  } catch (error) {
    console.error('Error getting city recommendations:', error);
    return null;
  }
};