import React from 'react';
import { User } from 'lucide-react';
import { User as UserType } from '../types';

interface HeaderProps {
  user: UserType;
  onNavigate: (state: 'planning' | 'results' | 'dashboard' | 'about') => void;
  currentState: string;
}

export const Header: React.FC<HeaderProps> = ({ user, onNavigate, currentState }) => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 glass border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('planning')}
              className="flex items-center hover:opacity-80 transition-opacity"
              aria-label="RoamMate Logo - Go to Home"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4 border-2 border-emerald-400/50 shadow-lg hover:border-emerald-500/70 transition-colors">
                <img 
                  src="/assets/images/ChatGPT Image Jun 30, 2025, 12_26_29 AM copy copy copy.png" 
                  alt="RoamMate Logo" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 drop-shadow-sm hover:text-emerald-700 transition-colors">RoamMate</h1>
                <p className="text-gray-800 text-sm font-medium drop-shadow-sm">The Smart Way to Plan Budget Trips</p>
              </div>
            </button>
          </div>
          
          <div className="flex items-center space-x-6">
            <button
              onClick={() => onNavigate('about')}
              className={`text-gray-900 hover:text-gray-700 transition-colors text-sm font-medium drop-shadow-sm ${
                currentState === 'about' ? 'text-emerald-700' : ''
              }`}
            >
              About
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className={`text-gray-900 hover:text-gray-700 transition-colors text-sm font-medium drop-shadow-sm ${
                currentState === 'dashboard' ? 'text-emerald-700' : ''
              }`}
            >
              Dashboard
            </button>
            <div className="flex items-center text-gray-900 drop-shadow-sm">
              <User className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">{user.name}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};