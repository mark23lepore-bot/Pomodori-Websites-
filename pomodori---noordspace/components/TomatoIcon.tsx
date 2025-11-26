import React from 'react';

interface TomatoProps {
  className?: string;
  color?: string;
  stemColor?: string;
}

export const TomatoIcon: React.FC<TomatoProps> = ({ 
  className = "w-12 h-12", 
  color = "#D9381E", 
  stemColor = "#228B22" 
}) => {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Imperfect raw tomato shape */}
      <path 
        d="M50 95C75 95 95 78 95 55C95 35 80 15 55 18C30 15 5 35 5 55C5 78 25 95 50 95Z" 
        fill={color} 
      />
      {/* Stem */}
      <path 
        d="M50 15L60 5L55 25L70 20L60 30L50 25L40 30L30 20L45 25L40 5L50 15Z" 
        fill={stemColor} 
      />
    </svg>
  );
};

export const TomatoSlice: React.FC<TomatoProps> = ({ 
    className = "w-12 h-12", 
    color = "#D9381E"
  }) => {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" fill={color} />
        <circle cx="50" cy="50" r="40" fill="#ff6b6b" />
        {/* Seeds/Sections */}
        <path d="M50 50 L50 10 A40 40 0 0 1 85 30 Z" fill={color} opacity="0.8"/>
        <path d="M50 50 L85 30 A40 40 0 0 1 85 70 Z" fill={color} opacity="0.8"/>
        <path d="M50 50 L85 70 A40 40 0 0 1 50 90 Z" fill={color} opacity="0.8"/>
        <path d="M50 50 L50 90 A40 40 0 0 1 15 70 Z" fill={color} opacity="0.8"/>
        <path d="M50 50 L15 70 A40 40 0 0 1 15 30 Z" fill={color} opacity="0.8"/>
        <path d="M50 50 L15 30 A40 40 0 0 1 50 10 Z" fill={color} opacity="0.8"/>
      </svg>
    );
  };