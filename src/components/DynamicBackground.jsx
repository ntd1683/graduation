import React, { useEffect, useState, useCallback, useMemo } from 'react';

const DynamicBackground = React.memo(() => {
  const [particles, setParticles] = useState([]);

  // Tối ưu: giảm số particles từ 20 xuống 8
  const createParticles = useCallback(() => {
    const newParticles = [];
    for (let i = 0; i < 8; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 3 + 2,
        speed: Math.random() * 0.3 + 0.1,
        opacity: Math.random() * 0.4 + 0.2,
      });
    }
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    createParticles();

    // Tối ưu: giảm tần suất animation từ 50ms xuống 100ms
    const animateParticles = () => {
      setParticles(prevParticles => 
        prevParticles.map(particle => {
          const newY = particle.y - particle.speed;
          return {
            ...particle,
            y: newY < -10 ? window.innerHeight + 10 : newY,
            x: particle.x + Math.sin(particle.y * 0.005) * 0.3,
          };
        })
      );
    };

    const interval = setInterval(animateParticles, 100);
    return () => clearInterval(interval);
  }, [createParticles]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50"></div>
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-100/30 to-transparent animate-pulse"></div>
      
      {/* Floating particles - tối ưu với will-change */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-r from-pink-300 to-purple-300 opacity-20"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            willChange: 'transform',
            transform: 'translateZ(0)', // Force GPU acceleration
          }}
        />
      ))}
      
      {/* Tối ưu: giảm số sparkle effects từ 4 xuống 2 */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-300 rounded-full animate-sparkle"></div>
      <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-blue-300 rounded-full animate-sparkle" style={{ animationDelay: '1.5s' }}></div>
      
      {/* Tối ưu: giảm số decorative shapes từ 4 xuống 2 */}
      <div className="absolute top-10 left-10 w-16 h-16 border-2 border-pink-200 rounded-full animate-spin" style={{ animationDuration: '30s' }}></div>
      <div className="absolute bottom-10 right-10 w-14 h-14 border-2 border-yellow-200 rounded-full animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }}></div>
    </div>
  );
});

export default DynamicBackground;
