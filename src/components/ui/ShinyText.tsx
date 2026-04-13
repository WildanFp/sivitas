'use client';

import React, { useMemo } from 'react';

interface ShinyTextProps {
  text: string;
  speed?: number;
  delay?: number;
  color?: string;
  shineColor?: string;
  spread?: number;
  direction?: 'left' | 'right';
  className?: string;
  disabled?: boolean;
}

const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  speed = 3,
  delay = 0,
  color = '#9CA3AF',
  shineColor = '#ffffff',
  spread = 80,
  direction = 'left',
  className = '',
  disabled = false,
}) => {
  const gradientStyle = useMemo<React.CSSProperties>(() => {
    const stopA = (100 - spread) / 2;
    const stopB = 50;
    const stopC = 100 - stopA;
    return {
      background: `linear-gradient(120deg, ${color} 0%, ${color} ${stopA}%, ${shineColor} ${stopB}%, ${color} ${stopC}%, ${color} 100%)`,
      backgroundSize: '250% auto',
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      display: 'inline-block',
      ...(disabled
        ? {}
        : {
            animation: `shinyTextAnim ${speed}s linear ${delay}s infinite ${direction === 'right' ? 'reverse' : ''}`,
          }),
    };
  }, [color, shineColor, spread, speed, delay, direction, disabled]);

  return (
    <>
      <style>{`
        @keyframes shinyTextAnim {
          from { background-position: 200% center; }
          to   { background-position: -200% center; }
        }
      `}</style>
      <span className={className} style={gradientStyle}>
        {text}
      </span>
    </>
  );
};

export default ShinyText;
