import React from 'react';
import { ArrowLeft, Plane, Train, Car, MapPin, Star, IndianRupee, AlertTriangle, CheckCircle, Users, Calendar, Clock, Sparkles, Save } from 'lucide-react';
import { TripRecommendation, SavedTrip } from '../../types';

interface TripResultsProps {
  tripData: any;
  recommendations: TripRecommendation;
  onBack: () => void;
  onSaveTrip: (trip: SavedTrip) => void;
}

export const TripResults: React.FC<TripResultsProps> = ({ tripData, recommendations, onBack, onSaveTrip }) => {
  const getTransportIcon = (mode: string) => {
    switch (mode) {
      case 'flight': return <Plane className="w-6 h-6" />;
      case 'train': return <Train className="w-6 h-6" />;
      case 'road': return <Car className="w-6 h-6" />;
      default: return <Car className="w-6 h-6" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleSaveTrip = () => {
    const savedTrip: SavedTrip = {
      id: Date.now().toString(),
      from: tripData.from,
      to: tripData.to,
      budget: tripData.budget,
      members: tripData.members,
      duration: tripData.duration,
      category: tripData.category,
      interests: tripData.interests,
      totalCost: recommendations.budgetBreakdown.total,
      createdAt: new Date().toISOString(),
      status: 'planned'
    };
    
    onSaveTrip(savedTrip);
    alert('Trip saved to your dashboard!');
  };

  return (
    <div className="min-h-screen p-4 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 fade-in">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="flex items-center text-gray-900 hover:text-gray-700 transition-colors mr-6 btn-3d p-3 bg-white/20 rounded-xl backdrop-blur-sm border border-white/30"
            >
              <ArrowLeft className="w-6 h-6 mr-2" />
              Back to Planning
            </button>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 drop-shadow-lg">
                {tripData.from} → {tripData.to}
              </h1>
              <div className="flex items-center text-gray-800 text-lg mt-2 font-medium">
                <Users className="w-5 h-5 mr-2" />
                {tripData.members} {tripData.members === 1 ? 'Person' : 'People'}
                <Calendar className="w-5 h-5 ml-6 mr-2" />
                {tripData.duration} Days
                <Sparkles className="w-5 h-5 ml-6 mr-2" />
                {tripData.category.charAt(0).toUpperCase() + tripData.category.slice(1)} Travel
              </div>
            </div>
          </div>
          
          <button
            onClick={handleSaveTrip}
            className="flex items-center bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 transition-all transform hover:scale-105 btn-3d shadow-lg"
          >
            <Save className="w-5 h-5 mr-2" />
            Save Trip
          </button>
        </div>

        {/* Budget Status */}
        <div className={`glass floating-card card-3d p-8 mb-8 ${
          recommendations.isBudgetSufficient ? 'border-emerald-400' : 'border-red-400'
        } border-2 fade-in pulse-glow`}>
          <div className="flex items-center mb-6">
            {recommendations.isBudgetSufficient ? (
              <CheckCircle className="w-8 h-8 text-emerald-600 mr-4" />
            ) : (
              <AlertTriangle className="w-8 h-8 text-red-500 mr-4" />
            )}
            <h2 className="text-2xl font-bold text-gray-900 drop-shadow-sm">
              {recommendations.isBudgetSufficient ? 'Budget Approved! 🎉' : 'Budget Insufficient ⚠️'}
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card-3d">
              <p className="text-gray-800 mb-3 text-lg font-medium">Your Budget: {formatCurrency(tripData.budget)}</p>
              <p className="text-gray-800 mb-6 text-lg font-medium">AI Estimated Cost: {formatCurrency(recommendations.budgetBreakdown.total)}</p>
              
              {!recommendations.isBudgetSufficient && recommendations.budgetSuggestions && (
                <div className="bg-red-500/20 p-6 rounded-xl border border-red-400/50 backdrop-blur-sm">
                  <h3 className="text-gray-900 font-semibold mb-4 text-lg">AI Suggestions:</h3>
                  <ul className="text-gray-800 space-y-2 font-medium">
                    {recommendations.budgetSuggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-red-500 mr-2">•</span>
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            
            <div className="bg-white/20 p-6 rounded-xl card-3d backdrop-blur-sm border border-white/30">
              <h3 className="text-gray-900 font-semibold mb-4 text-lg">AI Budget Breakdown</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-800 font-medium">
                  <span>🚗 Transport:</span>
                  <span className="font-semibold">{formatCurrency(recommendations.budgetBreakdown.transport)}</span>
                </div>
                <div className="flex justify-between text-gray-800 font-medium">
                  <span>🏨 Accommodation:</span>
                  <span className="font-semibold">{formatCurrency(recommendations.budgetBreakdown.accommodation)}</span>
                </div>
                <div className="flex justify-between text-gray-800 font-medium">
                  <span>🍽️ Food:</span>
                  <span className="font-semibold">{formatCurrency(recommendations.budgetBreakdown.food)}</span>
                </div>
                <div className="flex justify-between text-gray-800 font-medium">
                  <span>🎯 Activities:</span>
                  <span className="font-semibold">{formatCurrency(recommendations.budgetBreakdown.activities)}</span>
                </div>
                <div className="flex justify-between text-gray-800 font-medium">
                  <span>💼 Miscellaneous:</span>
                  <span className="font-semibold">{formatCurrency(recommendations.budgetBreakdown.miscellaneous)}</span>
                </div>
                <div className="border-t border-white/30 pt-3 flex justify-between text-gray-900 font-bold text-lg">
                  <span>Total:</span>
                  <span className="text-emerald-700">{formatCurrency(recommendations.budgetBreakdown.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Transport Options */}
          <div className="glass floating-card card-3d p-8 fade-in">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center drop-shadow-sm">
              <Plane className="w-6 h-6 mr-3 text-emerald-600" />
              AI Transport Options
            </h2>
            <div className="space-y-6">
              {recommendations.transport.map((option, index) => (
                <div key={index} className="bg-white/20 p-6 rounded-xl card-3d hover:bg-white/30 transition-all backdrop-blur-sm border border-white/30">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      {getTransportIcon(option.mode)}
                      <span className="text-gray-900 font-semibold ml-3 capitalize text-lg">{option.mode}</span>
                    </div>
                    <span className="text-emerald-700 font-bold text-xl">{formatCurrency(option.cost)}</span>
                  </div>
                  <div className="flex items-center text-gray-800 text-sm mb-2 font-medium">
                    <Clock className="w-4 h-4 mr-2" />
                    Duration: {option.duration}
                  </div>
                  <p className="text-gray-800 text-sm leading-relaxed font-medium">{option.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Hotels */}
          <div className="glass floating-card card-3d p-8 fade-in">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center drop-shadow-sm">
              <MapPin className="w-6 h-6 mr-3 text-teal-600" />
              AI Hotel Recommendations
            </h2>
            <div className="space-y-6">
              {recommendations.hotels.slice(0, 3).map((hotel, index) => (
                <div key={index} className="bg-white/20 p-6 rounded-xl card-3d hover:bg-white/30 transition-all backdrop-blur-sm border border-white/30">
                  {hotel.image && (
                    <div className="w-full h-32 mb-4 rounded-lg overflow-hidden">
                      <img 
                        src={hotel.image} 
                        alt={hotel.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-gray-900 font-semibold text-lg">{hotel.name}</h3>
                    <div className="flex items-center">
                      <Star className="w-5 h-5 text-yellow-500 mr-1" />
                      <span className="text-gray-900 font-semibold">{hotel.rating}</span>
                    </div>
                  </div>
                  <p className="text-emerald-700 font-bold mb-3 text-lg">{formatCurrency(hotel.pricePerNight)}/night</p>
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.slice(0, 4).map((amenity, i) => (
                      <span key={i} className="text-xs bg-emerald-500/30 text-emerald-700 px-3 py-1 rounded-full border border-emerald-400/50 font-medium">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attractions */}
        <div className="glass floating-card card-3d p-8 mt-8 fade-in">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center drop-shadow-sm">
            <Sparkles className="w-6 h-6 mr-3 text-cyan-600" />
            AI-Curated Top Attractions
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.attractions.slice(0, 6).map((attraction, index) => (
              <div key={index} className="bg-white/20 p-6 rounded-xl card-3d hover:bg-white/30 transition-all backdrop-blur-sm border border-white/30">
                {attraction.image && (
                  <div className="w-full h-32 mb-4 rounded-lg overflow-hidden">
                    <img 
                      src={attraction.image} 
                      alt={attraction.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-gray-900 font-semibold text-lg">{attraction.name}</h3>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 mr-1" />
                    <span className="text-gray-900 text-sm font-medium">{attraction.rating}</span>
                  </div>
                </div>
                <p className="text-teal-700 text-sm mb-2 font-medium">{attraction.type}</p>
                <p className="text-emerald-700 font-bold mb-3">{formatCurrency(attraction.cost)}</p>
                <p className="text-gray-800 text-sm leading-relaxed font-medium">{attraction.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Restaurants */}
        <div className="glass floating-card card-3d p-8 mt-8 mb-8 fade-in">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center drop-shadow-sm">
            <IndianRupee className="w-6 h-6 mr-3 text-orange-600" />
            AI Food Recommendations
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendations.restaurants.slice(0, 4).map((restaurant, index) => (
              <div key={index} className="bg-white/20 p-6 rounded-xl card-3d hover:bg-white/30 transition-all backdrop-blur-sm border border-white/30">
                <h3 className="text-gray-900 font-semibold mb-2 text-lg">{restaurant.name}</h3>
                <p className="text-teal-700 text-sm mb-3 font-medium">{restaurant.cuisine}</p>
                <div className="flex justify-between items-center">
                  <span className="text-emerald-700 font-bold">{formatCurrency(restaurant.avgCost)}</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 mr-1" />
                    <span className="text-gray-900 text-sm font-medium">{restaurant.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};