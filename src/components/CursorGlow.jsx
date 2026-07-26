import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -300, y: -300 });
  const [isHovered, setIsHovered] = useState(true);
  const { isPurple } = useTheme();

  useEffect(() => {
    const handleMove = (e) => {
      let clientX = e.clientX;
      let clientY = e.clientY;

      if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      }

      if (clientX !== undefined && clientY !== undefined) {
        setPosition({ x: clientX, y: clientY });
        setIsHovered(true);
      }
    };

    const handleLeave = () => {
      setIsHovered(false);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('touchmove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  const glowGradient = isPurple
    ? 'radial-gradient(circle, rgba(168, 85, 247, 0.22) 0%, rgba(192, 132, 252, 0.08) 45%, transparent 70%)'
    : 'radial-gradient(circle, rgba(34, 197, 94, 0.18) 0%, rgba(34, 197, 94, 0.05) 45%, transparent 70%)';

  return (
    <div
      className={`pointer-events-none fixed top-0 left-0 z-20 transition-opacity duration-300 ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        width: '550px',
        height: '550px',
        borderRadius: '50%',
        background: glowGradient,
        transform: `translate3d(${position.x - 275}px, ${position.y - 275}px, 0)`,
        willChange: 'transform',
        transition: 'background 0.5s ease',
      }}
    />
  );
}
