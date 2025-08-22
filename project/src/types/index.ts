export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface TripPlan {
  id: string;
  userId: string;
  from: string;
  to: string;
  budget: number;
  members: number;
  duration: number;
  interests: string[];
  transportMode: 'road' | 'train' | 'flight';
  createdAt: string;
}

export interface SavedTrip {
  id: string;
  from: string;
  to: string;
  budget: number;
  members: number;
  duration: number;
  category: 'premium' | 'moderate' | 'budget';
  interests: string[];
  totalCost: number;
  createdAt: string;
  status: 'planned' | 'completed' | 'cancelled';
}

export interface TripRecommendation {
  transport: {
    mode: 'road' | 'train' | 'flight';
    cost: number;
    duration: string;
    details: string;
  }[];
  hotels: {
    name: string;
    rating: number;
    pricePerNight: number;
    amenities: string[];
    image?: string;
  }[];
  attractions: {
    name: string;
    type: string;
    cost: number;
    description: string;
    rating: number;
    image?: string;
  }[];
  restaurants: {
    name: string;
    cuisine: string;
    avgCost: number;
    rating: number;
  }[];
  budgetBreakdown: {
    transport: number;
    accommodation: number;
    food: number;
    activities: number;
    miscellaneous: number;
    total: number;
  };
  isBudgetSufficient: boolean;
  budgetSuggestions?: string[];
}

export type TravelInterest = 
  | 'Adventure'
  | 'Culture' 
  | 'Food'
  | 'History'
  | 'Nature'
  | 'Beaches'
  | 'Nightlife'
  | 'Shopping'
  | 'Art'
  | 'Architecture'
  | 'Photography'
  | 'Relaxation';