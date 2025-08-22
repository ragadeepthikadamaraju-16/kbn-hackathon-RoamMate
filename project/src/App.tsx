import React, { useState } from 'react';
import { Header } from './components/Header';
import { PlanningForm } from './components/TripPlanning/PlanningForm';
import { TripResults } from './components/TripPlanning/TripResults';
import { UserDashboard } from './components/Dashboard/UserDashboard';
import { AboutPage } from './components/About/AboutPage';
import { MovingElements } from './components/3D/MovingElements';
import { BoltBadge } from './components/BoltBadge';
import { planTrip } from './services/tripService';
import { TripRecommendation, SavedTrip } from './types';

type AppState = 'planning' | 'results' | 'dashboard' | 'about';

function App() {
  const [appState, setAppState] = useState<AppState>('planning');
  const [tripData, setTripData] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<TripRecommendation | null>(null);
  const [planningLoading, setPlanningLoading] = useState(false);
  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([]);

  // Mock user data since authentication is removed
  const user = {
    id: 'user-1',
    name: 'Travel Explorer',
    email: 'explorer@roammate.com',
    createdAt: new Date().toISOString()
  };

  const handlePlanTrip = async (planData: any) => {
    setPlanningLoading(true);
    setTripData(planData);
    
    try {
      const tripRecommendations = await planTrip(planData);
      setRecommendations(tripRecommendations);
      setAppState('results');
    } catch (error) {
      console.error('Error planning trip:', error);
    } finally {
      setPlanningLoading(false);
    }
  };

  const handleBackToPlanning = () => {
    setAppState('planning');
    setTripData(null);
    setRecommendations(null);
  };

  const handleSaveTrip = (trip: SavedTrip) => {
    setSavedTrips(prev => [...prev, trip]);
  };

  const handleNavigation = (state: AppState) => {
    setAppState(state);
  };

  if (planningLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center relative">
        <MovingElements />
        <div className="glass floating-card p-12 text-center relative z-10 max-w-md">
          <div className="loading-3d rounded-full h-20 w-20 border-b-4 border-gradient-to-r from-emerald-500 to-teal-600 mx-auto mb-8"></div>
          <h2 className="text-gray-900 text-2xl font-bold mb-4 drop-shadow-lg">AI is Planning Your Trip</h2>
          <p className="text-gray-800 text-lg mb-2 font-medium">Analyzing destinations...</p>
          <p className="text-gray-700 text-sm font-medium">This may take a few moments</p>
          <div className="mt-6 flex justify-center space-x-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
        <BoltBadge />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <MovingElements />
      <Header user={user} onNavigate={handleNavigation} currentState={appState} />
      
      <div className="pt-20 relative z-10">
        {appState === 'planning' && (
          <PlanningForm onPlanTrip={handlePlanTrip} />
        )}
        
        {appState === 'results' && tripData && recommendations && (
          <TripResults 
            tripData={tripData}
            recommendations={recommendations}
            onBack={handleBackToPlanning}
            onSaveTrip={handleSaveTrip}
          />
        )}

        {appState === 'dashboard' && (
          <UserDashboard 
            user={user}
            savedTrips={savedTrips}
            onPlanNewTrip={() => setAppState('planning')}
          />
        )}

        {appState === 'about' && (
          <AboutPage onBackToPlanning={() => setAppState('planning')} />
        )}
      </div>
      
      {/* Bolt Badge - Always visible */}
      <BoltBadge />
    </div>
  );
}

export default App;