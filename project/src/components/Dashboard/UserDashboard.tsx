import React from 'react';
import { ArrowLeft, MapPin, Calendar, Users, IndianRupee, TrendingUp, Star, Compass, Award, Target } from 'lucide-react';
import { User, SavedTrip } from '../../types';

interface UserDashboardProps {
  user: User;
  savedTrips: SavedTrip[];
  onPlanNewTrip: () => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ user, savedTrips, onPlanNewTrip }) => {
  // Mock data for demonstration
  const mockSavedTrips: SavedTrip[] = [
    {
      id: '1',
      from: 'Mumbai',
      to: 'Goa',
      budget: 15000,
      members: 2,
      duration: 4,
      category: 'moderate',
      interests: ['Beaches', 'Food', 'Relaxation'],
      totalCost: 14500,
      createdAt: '2024-01-15',
      status: 'completed'
    },
    {
      id: '2',
      from: 'Delhi',
      to: 'Manali',
      budget: 25000,
      members: 4,
      duration: 6,
      category: 'budget',
      interests: ['Adventure', 'Nature', 'Photography'],
      totalCost: 22000,
      createdAt: '2024-02-20',
      status: 'planned'
    },
    {
      id: '3',
      from: 'Bangalore',
      to: 'Kerala',
      budget: 35000,
      members: 2,
      duration: 7,
      category: 'premium',
      interests: ['Culture', 'Nature', 'Food'],
      totalCost: 33000,
      createdAt: '2024-03-10',
      status: 'planned'
    }
  ];

  const allTrips = [...savedTrips, ...mockSavedTrips];
  const totalTrips = allTrips.length;
  const totalBudget = allTrips.reduce((sum, trip) => sum + trip.budget, 0);
  const totalSpent = allTrips.reduce((sum, trip) => sum + trip.totalCost, 0);
  const avgCostPerTrip = totalTrips > 0 ? Math.round(totalSpent / totalTrips) : 0;
  const uniqueDestinations = new Set(allTrips.map(trip => trip.to)).size;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'premium': return 'text-yellow-600 bg-yellow-400/30';
      case 'moderate': return 'text-emerald-600 bg-emerald-400/30';
      case 'budget': return 'text-blue-600 bg-blue-400/30';
      default: return 'text-gray-600 bg-gray-400/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-emerald-600 bg-emerald-400/30';
      case 'planned': return 'text-blue-600 bg-blue-400/30';
      case 'cancelled': return 'text-red-600 bg-red-400/30';
      default: return 'text-gray-600 bg-gray-400/30';
    }
  };

  return (
    <div className="min-h-screen p-4 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 fade-in">
          <div className="flex items-center">
            <button
              onClick={onPlanNewTrip}
              className="flex items-center text-gray-900 hover:text-gray-700 transition-colors mr-6 btn-3d p-3 bg-white/20 rounded-xl backdrop-blur-sm border border-white/30"
            >
              <ArrowLeft className="w-6 h-6 mr-2" />
              Back to Planning
            </button>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2 drop-shadow-lg">Travel Dashboard</h1>
              <p className="text-gray-800 text-lg font-medium drop-shadow-md">Welcome back, {user.name}!</p>
            </div>
          </div>
          <button
            onClick={onPlanNewTrip}
            className="bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-emerald-600 hover:via-teal-700 hover:to-cyan-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 transition-all transform hover:scale-105 btn-3d shadow-lg"
          >
            Plan New Trip
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glass floating-card card-3d p-6 fade-in">
            <div className="flex items-center justify-between mb-4">
              <Compass className="w-8 h-8 text-emerald-600" />
              <span className="text-2xl font-bold text-gray-900">{totalTrips}</span>
            </div>
            <h3 className="text-gray-900 font-semibold">Total Trips</h3>
            <p className="text-gray-700 text-sm font-medium">Planned & Completed</p>
          </div>

          <div className="glass floating-card card-3d p-6 fade-in">
            <div className="flex items-center justify-between mb-4">
              <IndianRupee className="w-8 h-8 text-teal-600" />
              <span className="text-2xl font-bold text-gray-900">{formatCurrency(totalSpent).replace('₹', '')}</span>
            </div>
            <h3 className="text-gray-900 font-semibold">Total Spent</h3>
            <p className="text-gray-700 text-sm font-medium">Across all trips</p>
          </div>

          <div className="glass floating-card card-3d p-6 fade-in">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-cyan-600" />
              <span className="text-2xl font-bold text-gray-900">{formatCurrency(avgCostPerTrip).replace('₹', '')}</span>
            </div>
            <h3 className="text-gray-900 font-semibold">Avg Cost/Trip</h3>
            <p className="text-gray-700 text-sm font-medium">Per trip average</p>
          </div>

          <div className="glass floating-card card-3d p-6 fade-in">
            <div className="flex items-center justify-between mb-4">
              <MapPin className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">{uniqueDestinations}</span>
            </div>
            <h3 className="text-gray-900 font-semibold">Destinations</h3>
            <p className="text-gray-700 text-sm font-medium">Unique places visited</p>
          </div>
        </div>

        {/* Saved Trips */}
        <div className="glass floating-card card-3d p-8 mb-8 fade-in">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center drop-shadow-sm">
            <Award className="w-6 h-6 mr-3 text-emerald-600" />
            Your Travel History
          </h2>
          
          {allTrips.length === 0 ? (
            <div className="text-center py-12">
              <Compass className="w-16 h-16 text-emerald-600/50 mx-auto mb-4" />
              <p className="text-gray-800 text-lg mb-4 font-medium">No trips planned yet</p>
              <button
                onClick={onPlanNewTrip}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-2 px-6 rounded-lg font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all shadow-lg"
              >
                Plan Your First Trip
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTrips.map((trip) => (
                <div key={trip.id} className="bg-white/20 p-6 rounded-xl card-3d hover:bg-white/30 transition-all backdrop-blur-sm border border-white/30">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-gray-900 font-semibold text-lg">{trip.from} → {trip.to}</h3>
                      <p className="text-gray-700 text-sm font-medium">{new Date(trip.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(trip.category)}`}>
                        {trip.category}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(trip.status)}`}>
                        {trip.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-800 text-sm font-medium">
                      <Calendar className="w-4 h-4 mr-2" />
                      {trip.duration} days
                    </div>
                    <div className="flex items-center text-gray-800 text-sm font-medium">
                      <Users className="w-4 h-4 mr-2" />
                      {trip.members} {trip.members === 1 ? 'person' : 'people'}
                    </div>
                    <div className="flex items-center text-gray-800 text-sm font-medium">
                      <IndianRupee className="w-4 h-4 mr-2" />
                      {formatCurrency(trip.totalCost)} / {formatCurrency(trip.budget)}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {trip.interests.slice(0, 3).map((interest, index) => (
                      <span key={index} className="text-xs bg-emerald-500/30 text-emerald-700 px-2 py-1 rounded-full border border-emerald-400/50 font-medium">
                        {interest}
                      </span>
                    ))}
                    {trip.interests.length > 3 && (
                      <span className="text-xs bg-emerald-500/30 text-emerald-700 px-2 py-1 rounded-full border border-emerald-400/50 font-medium">
                        +{trip.interests.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-emerald-700 font-semibold">
                      Saved ₹{trip.budget - trip.totalCost}
                    </div>
                    <button className="text-emerald-700 hover:text-emerald-600 text-sm font-medium">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recommendations */}
        <div className="glass floating-card card-3d p-8 mb-8 fade-in">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center drop-shadow-sm">
            <Star className="w-6 h-6 mr-3 text-emerald-600" />
            Recommended for You
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 p-6 rounded-xl border border-emerald-400/50 backdrop-blur-sm">
              <h3 className="text-gray-900 font-semibold text-lg mb-2">Rajasthan Heritage Tour</h3>
              <p className="text-gray-800 text-sm mb-4 font-medium">Based on your interest in Culture and History</p>
              <div className="flex justify-between items-center">
                <span className="text-emerald-700 font-bold">₹18,000 - ₹35,000</span>
                <button className="text-emerald-700 hover:text-emerald-600 text-sm font-medium">
                  Explore
                </button>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-6 rounded-xl border border-blue-400/50 backdrop-blur-sm">
              <h3 className="text-gray-900 font-semibold text-lg mb-2">Himalayan Adventure</h3>
              <p className="text-gray-800 text-sm mb-4 font-medium">Perfect for Adventure and Nature lovers</p>
              <div className="flex justify-between items-center">
                <span className="text-blue-700 font-bold">₹22,000 - ₹45,000</span>
                <button className="text-blue-700 hover:text-blue-600 text-sm font-medium">
                  Explore
                </button>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 p-6 rounded-xl border border-yellow-400/50 backdrop-blur-sm">
              <h3 className="text-gray-900 font-semibold text-lg mb-2">South India Temple Trail</h3>
              <p className="text-gray-800 text-sm mb-4 font-medium">Discover ancient temples and rich culture</p>
              <div className="flex justify-between items-center">
                <span className="text-yellow-700 font-bold">₹15,000 - ₹28,000</span>
                <button className="text-yellow-700 hover:text-yellow-600 text-sm font-medium">
                  Explore
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Travel Tips */}
        <div className="glass floating-card card-3d p-8 fade-in">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center drop-shadow-sm">
            <Target className="w-6 h-6 mr-3 text-emerald-600" />
            Travel Tips for You
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/20 p-6 rounded-xl backdrop-blur-sm border border-white/30">
              <h3 className="text-gray-900 font-semibold mb-3">Budget Optimization</h3>
              <ul className="text-gray-800 space-y-2 text-sm font-medium">
                <li>• Book flights 2-3 months in advance for better deals</li>
                <li>• Consider train travel for distances under 500km</li>
                <li>• Stay in homestays for authentic local experiences</li>
                <li>• Eat at local restaurants to save 40-60% on food costs</li>
              </ul>
            </div>
            
            <div className="bg-white/20 p-6 rounded-xl backdrop-blur-sm border border-white/30">
              <h3 className="text-gray-900 font-semibold mb-3">Smart Planning</h3>
              <ul className="text-gray-800 space-y-2 text-sm font-medium">
                <li>• Travel during shoulder seasons for lower prices</li>
                <li>• Book accommodations with free breakfast included</li>
                <li>• Use public transport in cities to save money</li>
                <li>• Look for combo deals on attractions and activities</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};