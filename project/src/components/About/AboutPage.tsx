import React from 'react';
import { ArrowLeft, Zap, Shield, Globe, Users, TrendingUp, Award, CheckCircle, Star } from 'lucide-react';

interface AboutPageProps {
  onBackToPlanning: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onBackToPlanning }) => {
  return (
    <div className="min-h-screen p-4 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center mb-8 fade-in">
          <button
            onClick={onBackToPlanning}
            className="flex items-center text-gray-900 hover:text-gray-700 transition-colors mr-6 btn-3d p-3 bg-white/20 rounded-xl backdrop-blur-sm border border-white/30"
          >
            <ArrowLeft className="w-6 h-6 mr-2" />
            Back to Planning
          </button>
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-2 drop-shadow-lg">
              About RoamMate
            </h1>
            <p className="text-gray-800 text-xl font-medium drop-shadow-md">The Smart Way to Plan Budget Trips</p>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="glass floating-card card-3d p-8 mb-8 fade-in">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center drop-shadow-sm">
            <Globe className="w-8 h-8 mr-3 text-emerald-600" />
            Our Mission
          </h2>
          <p className="text-gray-800 text-lg leading-relaxed mb-6 font-medium">
            RoamMate revolutionizes travel planning by combining artificial intelligence with deep travel expertise. 
            We believe that everyone deserves to explore the world without breaking the bank. Our platform makes 
            budget-conscious travel planning effortless, intelligent, and personalized.
          </p>
          <p className="text-gray-800 text-lg leading-relaxed font-medium">
            Whether you're a backpacker seeking adventure, a family planning a vacation, or a business traveler 
            optimizing costs, RoamMate adapts to your unique needs and preferences.
          </p>
        </div>

        {/* Key Features */}
        <div className="glass floating-card card-3d p-8 mb-8 fade-in">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center drop-shadow-sm">
            <Zap className="w-8 h-8 mr-3 text-emerald-600" />
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/20 p-6 rounded-xl card-3d backdrop-blur-sm border border-white/30">
              <Shield className="w-8 h-8 text-emerald-600 mb-4" />
              <h3 className="text-gray-900 font-semibold text-lg mb-3">AI-Powered Planning</h3>
              <p className="text-gray-800 text-sm font-medium">Advanced algorithms analyze thousands of options to create optimal itineraries</p>
            </div>
            <div className="bg-white/20 p-6 rounded-xl card-3d backdrop-blur-sm border border-white/30">
              <TrendingUp className="w-8 h-8 text-emerald-600 mb-4" />
              <h3 className="text-gray-900 font-semibold text-lg mb-3">Smart Budget Management</h3>
              <p className="text-gray-800 text-sm font-medium">Real-time cost optimization and budget tracking across all categories</p>
            </div>
            <div className="bg-white/20 p-6 rounded-xl card-3d backdrop-blur-sm border border-white/30">
              <Users className="w-8 h-8 text-emerald-600 mb-4" />
              <h3 className="text-gray-900 font-semibold text-lg mb-3">Personalized Recommendations</h3>
              <p className="text-gray-800 text-sm font-medium">Tailored suggestions based on your interests and travel style</p>
            </div>
            <div className="bg-white/20 p-6 rounded-xl card-3d backdrop-blur-sm border border-white/30">
              <Globe className="w-8 h-8 text-emerald-600 mb-4" />
              <h3 className="text-gray-900 font-semibold text-lg mb-3">Comprehensive Coverage</h3>
              <p className="text-gray-800 text-sm font-medium">Extensive database of destinations, hotels, and attractions across India</p>
            </div>
            <div className="bg-white/20 p-6 rounded-xl card-3d backdrop-blur-sm border border-white/30">
              <Award className="w-8 h-8 text-emerald-600 mb-4" />
              <h3 className="text-gray-900 font-semibold text-lg mb-3">Quality Assurance</h3>
              <p className="text-gray-800 text-sm font-medium">Verified reviews and ratings for all recommended services</p>
            </div>
            <div className="bg-white/20 p-6 rounded-xl card-3d backdrop-blur-sm border border-white/30">
              <CheckCircle className="w-8 h-8 text-emerald-600 mb-4" />
              <h3 className="text-gray-900 font-semibold text-lg mb-3">Easy Booking</h3>
              <p className="text-gray-800 text-sm font-medium">Seamless integration with booking platforms for hassle-free reservations</p>
            </div>
          </div>
        </div>

        {/* Travel Categories */}
        <div className="glass floating-card card-3d p-8 mb-8 fade-in">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 drop-shadow-sm">Travel Categories We Support</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 p-6 rounded-xl border border-yellow-400/50 backdrop-blur-sm">
              <Star className="w-8 h-8 text-yellow-600 mb-4" />
              <h3 className="text-gray-900 font-bold text-xl mb-3">Premium</h3>
              <p className="text-gray-800 mb-4 font-medium">Luxury travel with premium accommodations, flights, and fine dining experiences.</p>
              <ul className="text-gray-700 text-sm space-y-1 font-medium">
                <li>• 5-star hotels and resorts</li>
                <li>• Business class flights</li>
                <li>• Fine dining restaurants</li>
                <li>• Private tours and experiences</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 p-6 rounded-xl border border-emerald-400/50 backdrop-blur-sm">
              <TrendingUp className="w-8 h-8 text-emerald-600 mb-4" />
              <h3 className="text-gray-900 font-bold text-xl mb-3">Moderate</h3>
              <p className="text-gray-800 mb-4 font-medium">Balanced comfort and value with mid-range accommodations and mixed transport.</p>
              <ul className="text-gray-700 text-sm space-y-1 font-medium">
                <li>• 3-4 star hotels</li>
                <li>• Economy flights or AC trains</li>
                <li>• Good restaurants</li>
                <li>• Group tours and activities</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-6 rounded-xl border border-blue-400/50 backdrop-blur-sm">
              <Users className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-gray-900 font-bold text-xl mb-3">Budget</h3>
              <p className="text-gray-800 mb-4 font-medium">Cost-effective travel with hostels, public transport, and local experiences.</p>
              <ul className="text-gray-700 text-sm space-y-1 font-medium">
                <li>• Hostels and budget hotels</li>
                <li>• Trains and buses</li>
                <li>• Local street food</li>
                <li>• Free and low-cost attractions</li>
              </ul>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="glass floating-card card-3d p-8 mb-8 fade-in">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 drop-shadow-sm">How RoamMate Works</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-gray-900 font-semibold mb-2">Input Preferences</h3>
              <p className="text-gray-800 text-sm font-medium">Tell us your destination, budget, duration, and interests</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-gray-900 font-semibold mb-2">AI Analysis</h3>
              <p className="text-gray-800 text-sm font-medium">Our AI processes thousands of options to find the best matches</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-gray-900 font-semibold mb-2">Get Recommendations</h3>
              <p className="text-gray-800 text-sm font-medium">Receive personalized itinerary with detailed cost breakdown</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="text-gray-900 font-semibold mb-2">Book & Travel</h3>
              <p className="text-gray-800 text-sm font-medium">Save your plan and book directly through our platform</p>
            </div>
          </div>
        </div>

        {/* Technology */}
        <div className="glass floating-card card-3d p-8 mb-8 fade-in">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 drop-shadow-sm">Powered by Advanced Technology</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-gray-900 font-semibold text-xl mb-4">Artificial Intelligence</h3>
              <p className="text-gray-800 mb-4 font-medium">
                Our AI engine uses machine learning algorithms trained on millions of travel data points to provide 
                accurate cost estimates, optimal routing, and personalized recommendations.
              </p>
              <ul className="text-gray-700 space-y-2 font-medium">
                <li>• Real-time price monitoring</li>
                <li>• Predictive cost analysis</li>
                <li>• Preference learning</li>
                <li>• Dynamic optimization</li>
              </ul>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold text-xl mb-4">Data Integration</h3>
              <p className="text-gray-800 mb-4 font-medium">
                We integrate with multiple data sources to ensure comprehensive coverage and up-to-date information 
                about destinations, prices, and availability.
              </p>
              <ul className="text-gray-700 space-y-2 font-medium">
                <li>• Live booking systems</li>
                <li>• Weather and seasonal data</li>
                <li>• User reviews and ratings</li>
                <li>• Local event calendars</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="glass floating-card card-3d p-8 mb-8 fade-in">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center drop-shadow-sm">RoamMate by the Numbers</h2>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-emerald-600 mb-2 drop-shadow-sm">50K+</div>
              <p className="text-gray-800 font-medium">Trips Planned</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-teal-600 mb-2 drop-shadow-sm">500+</div>
              <p className="text-gray-800 font-medium">Destinations Covered</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-600 mb-2 drop-shadow-sm">95%</div>
              <p className="text-gray-800 font-medium">User Satisfaction</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2 drop-shadow-sm">₹2Cr+</div>
              <p className="text-gray-800 font-medium">Money Saved</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="glass floating-card card-3d p-8 text-center fade-in">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 drop-shadow-sm">Ready to Start Your Journey?</h2>
          <p className="text-gray-800 text-lg mb-8 font-medium">
            Join thousands of smart travelers who trust RoamMate for their budget-friendly adventures.
          </p>
          <button
            onClick={onBackToPlanning}
            className="bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-emerald-600 hover:via-teal-700 hover:to-cyan-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 transition-all transform hover:scale-105 pulse-glow btn-3d shadow-lg"
          >
            Plan Your Trip Now
          </button>
        </div>
      </div>
    </div>
  );
};