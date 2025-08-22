import React from 'react';

export const MovingElements: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Orange Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600"></div>
      
      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-orange-300/20 via-transparent to-orange-200/10"></div>

      {/* Colorful Hot Air Balloons */}
      <div className="balloon-colorful-1" style={{ top: '10%', right: '15%' }}>
        <div className="balloon-body-rainbow"></div>
        <div className="balloon-basket-brown"></div>
      </div>

      <div className="balloon-colorful-2" style={{ top: '25%', left: '20%' }}>
        <div className="balloon-body-sunset"></div>
        <div className="balloon-basket-brown"></div>
      </div>

      {/* Enhanced 3D Moving Flight with rainbow trail */}
      <div className="flight-3d-rainbow">
        <div className="plane-body"></div>
        <div className="rainbow-trail"></div>
      </div>

      {/* Floating Landmarks */}
      <div className="landmark-eiffel" style={{ top: '30%', left: '10%' }}>
        <div className="eiffel-tower"></div>
      </div>

      <div className="landmark-arch" style={{ top: '40%', right: '25%' }}>
        <div className="arch-monument"></div>
      </div>

      <div className="landmark-colosseum" style={{ top: '60%', left: '30%' }}>
        <div className="colosseum-structure"></div>
      </div>

      {/* Colorful Building Silhouettes */}
      <div className="building-cluster-1" style={{ bottom: '20%', left: '5%' }}>
        <div className="building building-red"></div>
        <div className="building building-yellow"></div>
        <div className="building building-blue"></div>
      </div>

      <div className="building-cluster-2" style={{ bottom: '15%', right: '10%' }}>
        <div className="building building-green"></div>
        <div className="building building-orange"></div>
        <div className="building building-purple"></div>
      </div>

      {/* Floating Travel Icons */}
      <div className="travel-icon-passport" style={{ top: '45%', left: '80%' }}>
        <div className="passport-3d"></div>
      </div>

      <div className="travel-icon-camera" style={{ top: '55%', right: '30%' }}>
        <div className="camera-3d"></div>
      </div>

      <div className="travel-icon-map" style={{ top: '35%', left: '60%' }}>
        <div className="map-3d"></div>
      </div>

      {/* Rainbow Clouds */}
      <div className="cloud-rainbow-1" style={{ top: '15%', left: '40%' }}></div>
      <div className="cloud-rainbow-2" style={{ top: '25%', right: '40%' }}></div>
      <div className="cloud-rainbow-3" style={{ bottom: '30%', left: '70%' }}></div>

      {/* Animated Particles with colors */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className={`particle-colorful particle-${i % 6}`}
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `floatColorful ${8 + Math.random() * 12}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 8}s`
          }}
        ></div>
      ))}

      {/* Floating Compass with enhanced design */}
      <div className="compass-enhanced" style={{ top: '20%', left: '25%' }}>
        <div className="compass-ring"></div>
        <div className="compass-needle-enhanced"></div>
        <div className="compass-directions"></div>
      </div>

      {/* Travel Route Lines */}
      <div className="route-line route-line-1"></div>
      <div className="route-line route-line-2"></div>
      <div className="route-line route-line-3"></div>
    </div>
  );
};