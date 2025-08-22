import React, { useState } from 'react';
import { MapPin, DollarSign, Users, Calendar, Heart, Sparkles, Star, TrendingUp, Award } from 'lucide-react';
import { TravelInterest } from '../../types';
import { INDIAN_CITIES } from '../../data/indianCities';

const TRAVEL_INTERESTS: TravelInterest[] = [
  'Adventure', 'Culture', 'Food', 'History', 'Nature', 'Beaches',
  'Nightlife', 'Shopping', 'Art', 'Architecture', 'Photography', 'Relaxation'
];

interface PlanningFormProps {
  onPlanTrip: (planData: any) => void;
}

export const PlanningForm: React.FC<PlanningFormProps> = ({ onPlanTrip }) => {
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    budget: '',
    members: '1',
    duration: '',
    interests: [] as TravelInterest[],
    category: 'moderate' as 'premium' | 'moderate' | 'budget'
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [fromSearch, setFromSearch] = useState('');
  const [toSearch, setToSearch] = useState('');
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  const filteredFromCities = INDIAN_CITIES.filter(city =>
    city.toLowerCase().includes(fromSearch.toLowerCase())
  ).slice(0, 10);

  const filteredToCities = INDIAN_CITIES.filter(city =>
    city.toLowerCase().includes(toSearch.toLowerCase()) && city !== formData.from
  ).slice(0, 10);

  const handleInterestToggle = (interest: TravelInterest) => {
    setFormData(prev => {
      const newInterests = prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest];
      
      return {
        ...prev,
        interests: newInterests
      };
    });
    
    if (errors.interests) {
      setErrors(prev => ({ ...prev, interests: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.from.trim()) {
      newErrors.from = 'From city is required';
    }
    if (!formData.to.trim()) {
      newErrors.to = 'To city is required';
    }
    if (formData.from === formData.to) {
      newErrors.to = 'Destination must be different from departure city';
    }
    if (!formData.budget || parseInt(formData.budget) < 1000) {
      newErrors.budget = 'Budget must be at least ₹1,000';
    }
    if (!formData.duration || parseInt(formData.duration) < 1) {
      newErrors.duration = 'Duration must be at least 1 day';
    }
    if (formData.interests.length === 0) {
      newErrors.interests = 'Please select at least one interest';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    
    onPlanTrip({
      ...formData,
      budget: parseInt(formData.budget),
      members: parseInt(formData.members),
      duration: parseInt(formData.duration)
    });
    
    setLoading(false);
  };

  const handleFromInputBlur = () => {
    setTimeout(() => setShowFromDropdown(false), 200);
  };

  const handleToInputBlur = () => {
    setTimeout(() => setShowToDropdown(false), 200);
  };

  const getCategoryInfo = (category: string) => {
    switch (category) {
      case 'premium':
        return {
          icon: <Star className="w-5 h-5" />,
          title: 'Premium',
          description: 'Luxury hotels, flights, fine dining',
          costRange: '₹5,000+ per day per person',
          color: 'from-yellow-500 to-orange-500'
        };
      case 'moderate':
        return {
          icon: <TrendingUp className="w-5 h-5" />,
          title: 'Moderate',
          description: 'Mid-range comfort, mixed transport',
          costRange: '₹2,500+ per day per person',
          color: 'from-emerald-500 to-teal-500'
        };
      case 'budget':
        return {
          icon: <Award className="w-5 h-5" />,
          title: 'Budget',
          description: 'Hostels, trains, local experiences',
          costRange: '₹1,500+ per day per person',
          color: 'from-blue-500 to-cyan-500'
        };
      default:
        return getCategoryInfo('moderate');
    }
  };

  return (
    <div className="min-h-screen p-4 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-8 fade-in">
          <h1 className="text-5xl font-bold text-white mb-4 text-shadow-warm">
            Plan Your Perfect Journey
          </h1>
          <p className="text-white/90 text-xl font-medium text-shadow-warm">AI-powered trip planning with smart budget recommendations</p>
        </div>

        <form onSubmit={handleSubmit} className="glass floating-card p-8 space-y-8">
          {/* Travel Style Selection */}
          <div>
            <label className="block text-gray-900 font-semibold mb-6 text-lg text-shadow-warm">
              <Sparkles className="inline w-6 h-6 mr-2 text-emerald-600" />
              Choose Your Travel Style
            </label>
            
            <div className="grid md:grid-cols-3 gap-4">
              {(['premium', 'moderate', 'budget'] as const).map((category) => {
                const info = getCategoryInfo(category);
                const isSelected = formData.category === category;
                
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, category }))}
                    className={`travel-style-card ${category} p-6 text-left ${
                      isSelected ? 'selected' : ''
                    }`}
                  >
                    <div className="flex items-center mb-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${info.color} text-white mr-3 shadow-md`}>
                        {info.icon}
                      </div>
                      <h3 className="text-gray-900 font-bold text-lg">{info.title}</h3>
                    </div>
                    <p className="text-gray-800 text-sm mb-2 font-medium">{info.description}</p>
                    <p className="text-emerald-700 text-xs font-medium">{info.costRange}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* From and To Cities */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative">
              <label className="block text-gray-900 font-semibold mb-3 text-lg text-shadow-warm">
                <MapPin className="inline w-6 h-6 mr-2 text-emerald-600" />
                From City
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search departure city..."
                  value={fromSearch}
                  onChange={(e) => {
                    setFromSearch(e.target.value);
                    setShowFromDropdown(true);
                    if (errors.from) {
                      setErrors(prev => ({ ...prev, from: '' }));
                    }
                  }}
                  onFocus={() => setShowFromDropdown(true)}
                  onBlur={handleFromInputBlur}
                  className="form-input w-full p-4"
                />
                {showFromDropdown && fromSearch && filteredFromCities.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 dropdown-glass rounded-xl max-h-60 overflow-y-auto z-50">
                    {filteredFromCities.map(city => (
                      <button
                        key={city}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setFormData(prev => ({ ...prev, from: city }));
                          setFromSearch(city);
                          setShowFromDropdown(false);
                          if (errors.from) {
                            setErrors(prev => ({ ...prev, from: '' }));
                          }
                        }}
                        className="w-full text-left p-3 text-gray-900 hover:bg-white/30 transition-colors first:rounded-t-xl last:rounded-b-xl font-medium"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {formData.from && (
                <div className="mt-2 text-emerald-700 text-sm flex items-center font-medium">
                  <Sparkles className="w-4 h-4 mr-1" />
                  Selected: {formData.from}
                </div>
              )}
              {errors.from && <p className="text-red-600 text-sm mt-2 font-medium">{errors.from}</p>}
            </div>

            <div className="relative">
              <label className="block text-gray-900 font-semibold mb-3 text-lg text-shadow-warm">
                <MapPin className="inline w-6 h-6 mr-2 text-teal-600" />
                To City
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search destination city..."
                  value={toSearch}
                  onChange={(e) => {
                    setToSearch(e.target.value);
                    setShowToDropdown(true);
                    if (errors.to) {
                      setErrors(prev => ({ ...prev, to: '' }));
                    }
                  }}
                  onFocus={() => setShowToDropdown(true)}
                  onBlur={handleToInputBlur}
                  className="form-input w-full p-4"
                />
                {showToDropdown && toSearch && filteredToCities.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 dropdown-glass rounded-xl max-h-60 overflow-y-auto z-50">
                    {filteredToCities.map(city => (
                      <button
                        key={city}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setFormData(prev => ({ ...prev, to: city }));
                          setToSearch(city);
                          setShowToDropdown(false);
                          if (errors.to) {
                            setErrors(prev => ({ ...prev, to: '' }));
                          }
                        }}
                        className="w-full text-left p-3 text-gray-900 hover:bg-white/30 transition-colors first:rounded-t-xl last:rounded-b-xl font-medium"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {formData.to && (
                <div className="mt-2 text-emerald-700 text-sm flex items-center font-medium">
                  <Sparkles className="w-4 h-4 mr-1" />
                  Selected: {formData.to}
                </div>
              )}
              {errors.to && <p className="text-red-600 text-sm mt-2 font-medium">{errors.to}</p>}
            </div>
          </div>

          {/* Budget, Members, Duration */}
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-gray-900 font-semibold mb-3 text-lg text-shadow-warm">
                <DollarSign className="inline w-6 h-6 mr-2 text-emerald-600" />
                Total Budget (₹)
              </label>
              <input
                type="number"
                placeholder="e.g., 25000"
                value={formData.budget}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, budget: e.target.value }));
                  if (errors.budget) {
                    setErrors(prev => ({ ...prev, budget: '' }));
                  }
                }}
                className="form-input w-full p-4"
              />
              {errors.budget && <p className="text-red-600 text-sm mt-2 font-medium">{errors.budget}</p>}
            </div>

            <div>
              <label className="block text-gray-900 font-semibold mb-3 text-lg text-shadow-warm">
                <Users className="inline w-6 h-6 mr-2 text-teal-600" />
                Number of Members
              </label>
              <select
                value={formData.members}
                onChange={(e) => setFormData(prev => ({ ...prev, members: e.target.value }))}
                className="form-select w-full p-4"
              >
                {[1,2,3,4,5,6,7,8].map(num => (
                  <option key={num} value={num} className="text-gray-900 bg-white">
                    {num} {num === 1 ? 'Person' : 'People'}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-900 font-semibold mb-3 text-lg text-shadow-warm">
                <Calendar className="inline w-6 h-6 mr-2 text-cyan-600" />
                Duration (Days)
              </label>
              <input
                type="number"
                placeholder="e.g., 5"
                min="1"
                max="30"
                value={formData.duration}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, duration: e.target.value }));
                  if (errors.duration) {
                    setErrors(prev => ({ ...prev, duration: '' }));
                  }
                }}
                className="form-input w-full p-4"
              />
              {errors.duration && <p className="text-red-600 text-sm mt-2 font-medium">{errors.duration}</p>}
            </div>
          </div>

          {/* Travel Interests */}
          <div>
            <label className="block text-gray-900 font-semibold mb-6 text-lg text-shadow-warm">
              <Heart className="inline w-6 h-6 mr-2 text-red-500" />
              Travel Interests (Select all that apply)
            </label>
            
            {formData.interests.length > 0 && (
              <div className="mb-4 text-emerald-700 text-sm flex items-center font-medium">
                <Sparkles className="w-4 h-4 mr-1" />
                {formData.interests.length} interest{formData.interests.length !== 1 ? 's' : ''} selected: {formData.interests.join(', ')}
              </div>
            )}
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {TRAVEL_INTERESTS.map((interest) => {
                const isSelected = formData.interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleInterestToggle(interest)}
                    className={`interest-card p-3 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md border-2 border-emerald-400'
                        : 'bg-white/30 text-gray-900 hover:bg-white/40 border border-white/50 backdrop-filter backdrop-blur-sm'
                    }`}
                  >
                    <div className="flex items-center justify-center">
                      {isSelected && <Sparkles className="w-4 h-4 mr-2" />}
                      <span>{interest}</span>
                    </div>
                  </button>
                );
              })}
            </div>
            {errors.interests && <p className="text-red-600 text-sm mt-3 font-medium">{errors.interests}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 text-white py-6 rounded-xl font-semibold text-xl hover:from-emerald-600 hover:via-teal-700 hover:to-cyan-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed pulse-glow btn-3d shadow-lg"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="loading-3d rounded-full h-8 w-8 border-b-2 border-white mr-4"></div>
                AI is Planning Your Perfect Journey...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <Sparkles className="w-6 h-6 mr-3" />
                Create My AI-Powered Trip Plan
              </div>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};