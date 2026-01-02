
import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ className = "", size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Stem/Branch with Cross Shape */}
      <path 
        d="M50 8V35" 
        stroke="#91C13E" 
        strokeWidth="6" 
        strokeLinecap="round" 
      />
      <path 
        d="M40 16H60" 
        stroke="#91C13E" 
        strokeWidth="6" 
        strokeLinecap="round" 
      />
      
      {/* Leaves */}
      <path 
        d="M50 12C50 12 35 8 32 18C29 28 50 32 50 32C50 32 71 28 68 18C65 8 50 12 50 12Z" 
        fill="#91C13E" 
        fillOpacity="0.2"
      />
      <path 
        d="M50 12C50 12 42 10 38 15" 
        stroke="#91C13E" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <path 
        d="M50 12C50 12 58 10 62 15" 
        stroke="#91C13E" 
        strokeWidth="2" 
        strokeLinecap="round"
      />

      {/* Grapes Cluster */}
      {/* Top Row */}
      <circle cx="50" cy="42" r="8" fill="#632483" />
      <circle cx="40" cy="45" r="8" fill="#7B3A99" />
      <circle cx="60" cy="45" r="8" fill="#7B3A99" />
      
      {/* Mid Row */}
      <circle cx="45" cy="55" r="8" fill="#632483" />
      <circle cx="55" cy="55" r="8" fill="#632483" />
      <circle cx="35" cy="58" r="8" fill="#7B3A99" />
      <circle cx="65" cy="58" r="8" fill="#7B3A99" />
      
      {/* Lower Row */}
      <circle cx="50" cy="68" r="8" fill="#632483" />
      <circle cx="42" cy="71" r="8" fill="#7B3A99" />
      <circle cx="58" cy="71" r="8" fill="#7B3A99" />
      
      {/* Bottom */}
      <circle cx="50" cy="82" r="8" fill="#632483" />

      {/* Highlights for 3D effect */}
      <circle cx="48" cy="40" r="2" fill="white" fillOpacity="0.3" />
      <circle cx="38" cy="43" r="2" fill="white" fillOpacity="0.3" />
      <circle cx="43" cy="53" r="2" fill="white" fillOpacity="0.3" />
    </svg>
  );
};
