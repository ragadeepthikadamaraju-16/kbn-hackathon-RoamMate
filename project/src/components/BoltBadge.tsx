import React from 'react';
import { Zap } from 'lucide-react';

export const BoltBadge: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 fade-in">
      <a
        href="https://bolt.new"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
        aria-label="Built with Bolt"
      >
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Zap className="w-5 h-5 text-yellow-300 group-hover:text-yellow-200 transition-colors" />
            <div className="absolute inset-0 animate-pulse">
              <Zap className="w-5 h-5 text-yellow-400 opacity-50" />
            </div>
          </div>
          <span className="font-semibold text-sm tracking-wide">
            Built with Bolt
          </span>
        </div>
        
        {/* Animated background effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
        
        {/* Subtle glow effect */}
        <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </a>
    </div>
  );
};