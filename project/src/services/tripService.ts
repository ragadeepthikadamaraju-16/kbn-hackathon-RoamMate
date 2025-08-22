import { generateTripPlan, TripPlanRequest } from './geminiService';
import { TripRecommendation } from '../types';

export const planTrip = async (tripData: TripPlanRequest): Promise<TripRecommendation> => {
  try {
    // Use Gemini AI to generate the trip plan
    const aiRecommendations = await generateTripPlan(tripData);
    return aiRecommendations;
  } catch (error) {
    console.error('Error planning trip with AI:', error);
    
    // Fallback to mock data if AI fails
    return generateFallbackRecommendations(tripData);
  }
};

// Fallback function in case AI service fails
const generateFallbackRecommendations = (tripData: TripPlanRequest): TripRecommendation => {
  const { from, to, budget, members, duration, interests, category } = tripData;
  
  // Calculate base costs based on category
  const categoryMultiplier = {
    premium: 3.5,
    moderate: 2.0,
    budget: 1.0
  };
  
  const multiplier = categoryMultiplier[category] || 2.0;
  
  const baseTransportCost = getTransportCosts(from, to, category);
  const baseHotelCost = getHotelCosts(to, duration, category);
  const baseFoodCost = getFoodCosts(members, duration, category);
  const baseActivityCost = getActivityCosts(interests, duration, category);
  const miscCost = Math.floor(budget * 0.1);
  
  const totalCost = baseTransportCost.train + baseHotelCost + baseFoodCost + baseActivityCost + miscCost;
  
  return {
    transport: [
      {
        mode: 'train',
        cost: baseTransportCost.train,
        duration: '8-12 hours',
        details: getCategoryTransportDetails('train', category, from, to)
      },
      {
        mode: 'flight',
        cost: baseTransportCost.flight,
        duration: '2-3 hours',
        details: getCategoryTransportDetails('flight', category, from, to)
      },
      {
        mode: 'road',
        cost: baseTransportCost.road,
        duration: '12-15 hours',
        details: getCategoryTransportDetails('road', category, from, to)
      }
    ],
    hotels: getRecommendedHotels(to, category),
    attractions: getRecommendedAttractions(to, interests, category),
    restaurants: getRecommendedRestaurants(to, category),
    budgetBreakdown: {
      transport: baseTransportCost.train,
      accommodation: baseHotelCost,
      food: baseFoodCost,
      activities: baseActivityCost,
      miscellaneous: miscCost,
      total: totalCost
    },
    isBudgetSufficient: budget >= totalCost,
    budgetSuggestions: budget < totalCost ? getBudgetSuggestions(category, totalCost - budget) : undefined
  };
};

const getCategoryTransportDetails = (mode: string, category: string, from: string, to: string) => {
  const details = {
    premium: {
      train: `First AC from ${from} to ${to}, premium service with gourmet meals and priority booking.`,
      flight: `Business class flight from ${from} to ${to}, premium lounge access and 30kg baggage.`,
      road: `Luxury car rental with driver from ${from} to ${to}, premium vehicle with all amenities.`
    },
    moderate: {
      train: `AC 2-Tier from ${from} to ${to}, comfortable journey with meals included.`,
      flight: `Economy flight from ${from} to ${to}, standard service with 15kg baggage allowance.`,
      road: `AC taxi or self-drive car from ${from} to ${to}, comfortable mid-range vehicle.`
    },
    budget: {
      train: `AC 3-Tier or Sleeper from ${from} to ${to}, economical travel with basic amenities.`,
      flight: `Budget airline from ${from} to ${to}, basic service with carry-on baggage only.`,
      road: `Shared taxi or bus from ${from} to ${to}, most economical road transport option.`
    }
  };
  
  return details[category]?.[mode] || details.moderate[mode];
};

const getBudgetSuggestions = (category: string, shortfall: number) => {
  const suggestions = {
    premium: [
      'Consider downgrading to Moderate category to save 40-50%',
      'Book flights 2-3 months in advance for better deals',
      'Look for luxury hotel packages with inclusive meals',
      `Increase budget by ₹${Math.ceil(shortfall / 1000) * 1000} for premium experience`
    ],
    moderate: [
      'Consider Budget category to save 30-40%',
      'Choose train over flight for long-distance travel',
      'Look for mid-range hotels with good amenities',
      'Book accommodations with complimentary breakfast',
      `Increase budget by ₹${Math.ceil(shortfall / 1000) * 1000} for comfortable trip`
    ],
    budget: [
      'Stay in hostels or dormitories instead of private rooms',
      'Use public transport and shared rides',
      'Eat at local street food stalls and budget restaurants',
      'Look for free walking tours and attractions',
      'Consider traveling during off-season for lower prices',
      `Increase budget by ₹${Math.ceil(shortfall / 1000) * 1000} for basic comfort`
    ]
  };
  
  return suggestions[category] || suggestions.moderate;
};

const getTransportCosts = (from: string, to: string, category: string) => {
  const distance = Math.random() * 1000 + 200;
  const multipliers = {
    premium: { train: 2.5, flight: 3.0, road: 2.8 },
    moderate: { train: 1.5, flight: 2.0, road: 1.8 },
    budget: { train: 1.0, flight: 1.5, road: 1.2 }
  };
  
  const mult = multipliers[category] || multipliers.moderate;
  
  return {
    train: Math.floor(distance * 0.5 * mult.train + 500),
    flight: Math.floor(distance * 2 * mult.flight + 2000),
    road: Math.floor(distance * 0.8 * mult.road + 800)
  };
};

const getHotelCosts = (city: string, duration: number, category: string) => {
  const basePrices = {
    premium: Math.floor(Math.random() * 3000) + 5000,
    moderate: Math.floor(Math.random() * 2000) + 2500,
    budget: Math.floor(Math.random() * 1000) + 1200
  };
  
  return basePrices[category] * duration;
};

const getFoodCosts = (members: number, duration: number, category: string) => {
  const costPerPersonPerDay = {
    premium: 2000,
    moderate: 1200,
    budget: 600
  };
  
  return costPerPersonPerDay[category] * members * duration;
};

const getActivityCosts = (interests: string[], duration: number, category: string) => {
  const baseCostPerActivity = {
    premium: 1500,
    moderate: 800,
    budget: 400
  };
  
  const activitiesPerDay = Math.min(interests.length, 3);
  return baseCostPerActivity[category] * activitiesPerDay * duration;
};

const getRecommendedHotels = (city: string, category: string) => {
  const hotelData = {
    premium: [
      {
        name: `${city} Grand Palace Hotel`,
        rating: 4.8,
        pricePerNight: 8500,
        amenities: ['Spa', 'Pool', 'Fine Dining', 'Concierge', 'Valet', 'Business Center'],
        image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg'
      },
      {
        name: `Luxury ${city} Resort`,
        rating: 4.7,
        pricePerNight: 7200,
        amenities: ['Pool', 'Spa', 'Golf Course', 'Multiple Restaurants', 'Room Service'],
        image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg'
      }
    ],
    moderate: [
      {
        name: `${city} Comfort Inn`,
        rating: 4.2,
        pricePerNight: 3500,
        amenities: ['WiFi', 'AC', 'Restaurant', 'Gym', 'Pool'],
        image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg'
      },
      {
        name: `${city} Business Hotel`,
        rating: 4.0,
        pricePerNight: 3200,
        amenities: ['WiFi', 'AC', 'Breakfast', 'Business Center', 'Parking'],
        image: 'https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg'
      }
    ],
    budget: [
      {
        name: `${city} Budget Stay`,
        rating: 3.8,
        pricePerNight: 1800,
        amenities: ['WiFi', 'AC', 'Basic Restaurant'],
        image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg'
      },
      {
        name: `${city} Backpacker Hostel`,
        rating: 3.5,
        pricePerNight: 1200,
        amenities: ['WiFi', 'Shared Kitchen', 'Common Area', 'Lockers'],
        image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg'
      }
    ]
  };
  
  return hotelData[category] || hotelData.moderate;
};

const getRecommendedAttractions = (city: string, interests: string[], category: string) => {
  const attractions = [
    {
      name: `${city} Heritage Fort`,
      type: 'Historical',
      cost: category === 'premium' ? 200 : category === 'moderate' ? 100 : 50,
      description: 'Ancient fort with stunning architecture and panoramic city views',
      rating: 4.5,
      image: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg'
    },
    {
      name: `${city} Art Gallery`,
      type: 'Cultural',
      cost: category === 'premium' ? 300 : category === 'moderate' ? 150 : 100,
      description: 'Contemporary and traditional art exhibitions showcasing local artists',
      rating: 4.2,
      image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg'
    },
    {
      name: `${city} City Park`,
      type: 'Nature',
      cost: 0,
      description: 'Beautiful park perfect for relaxation, jogging, and photography',
      rating: 4.0,
      image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg'
    },
    {
      name: `${city} Food Street`,
      type: 'Food',
      cost: category === 'premium' ? 800 : category === 'moderate' ? 500 : 300,
      description: 'Famous street food destination with authentic local delicacies',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg'
    },
    {
      name: `${city} Adventure Park`,
      type: 'Adventure',
      cost: category === 'premium' ? 2000 : category === 'moderate' ? 1200 : 800,
      description: 'Thrilling activities including zip-lining, rock climbing, and adventure sports',
      rating: 4.3,
      image: 'https://images.pexels.com/photos/1666021/pexels-photo-1666021.jpeg'
    },
    {
      name: `${city} Beach Resort`,
      type: 'Beach',
      cost: category === 'premium' ? 600 : category === 'moderate' ? 300 : 200,
      description: 'Pristine beach with water sports, relaxation areas, and sunset views',
      rating: 4.4,
      image: 'https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg'
    }
  ];

  return attractions.filter(attraction => 
    interests.some(interest => 
      attraction.type.toLowerCase().includes(interest.toLowerCase()) ||
      attraction.description.toLowerCase().includes(interest.toLowerCase())
    )
  ).slice(0, 8);
};

const getRecommendedRestaurants = (city: string, category: string) => {
  const restaurantData = {
    premium: [
      {
        name: `${city} Fine Dining`,
        cuisine: 'Multi-cuisine',
        avgCost: 2500,
        rating: 4.6
      },
      {
        name: `Royal ${city} Restaurant`,
        cuisine: 'Indian',
        avgCost: 2200,
        rating: 4.5
      }
    ],
    moderate: [
      {
        name: `${city} Spice Kitchen`,
        cuisine: 'Indian',
        avgCost: 800,
        rating: 4.3
      },
      {
        name: `Cafe ${city}`,
        cuisine: 'Continental',
        avgCost: 1000,
        rating: 4.1
      }
    ],
    budget: [
      {
        name: `${city} Street Eats`,
        cuisine: 'Street Food',
        avgCost: 300,
        rating: 4.5
      },
      {
        name: `Local ${city} Dhaba`,
        cuisine: 'Indian',
        avgCost: 400,
        rating: 4.2
      }
    ]
  };
  
  return restaurantData[category] || restaurantData.moderate;
};