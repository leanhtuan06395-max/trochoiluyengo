
import React from 'react';

interface FrogProps {
  isJumping: boolean;
}

const Frog: React.FC<FrogProps> = ({ isJumping }) => {
  const jumpClass = isJumping ? 'transform -translate-y-8 scale-110' : '';
  return (
    <div className={`relative transition-transform duration-150 ease-out ${jumpClass}`} style={{ width: '120px', height: '100px'}}>
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg">
        {/* Body */}
        <ellipse cx="100" cy="130" rx="60" ry="40" fill="#6B8E23" />
        {/* Head */}
        <ellipse cx="100" cy="90" rx="55" ry="45" fill="#8FBC8F" />
        {/* Eyes */}
        <circle cx="70" cy="70" r="20" fill="white" />
        <circle cx="130" cy="70" r="20" fill="white" />
        <circle cx="70" cy="70" r="10" fill="black" />
        <circle cx="130" cy="70" r="10" fill="black" />
        {/* Mouth */}
        <path d="M 80 110 Q 100 125 120 110" stroke="black" strokeWidth="3" fill="none" />
        {/* Legs */}
        <path d="M 40 130 C 20 150, 20 170, 40 170" fill="none" stroke="#6B8E23" strokeWidth="15" strokeLinecap="round" />
        <path d="M 160 130 C 180 150, 180 170, 160 170" fill="none" stroke="#6B8E23" strokeWidth="15" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export default Frog;
