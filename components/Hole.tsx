import React from 'react';

interface HoleProps {
  isClosed: boolean;
  label?: string;
  onClick: () => void;
  size?: 'sm' | 'md' | 'lg';
  activeColor?: string;
}

const Hole: React.FC<HoleProps> = ({ isClosed, label, onClick, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={onClick}
        className={`
          relative rounded-full border-4 border-stone-800 transition-all duration-200 ease-in-out
          ${sizeClasses[size]}
          ${isClosed 
            ? 'bg-black' 
            : 'bg-stone-50'
          }
          hover:scale-105 active:scale-95 shadow-sm
        `}
        aria-label={isClosed ? "구멍 열기" : "구멍 막기"}
      >
      </button>
      {label && <span className="text-stone-600 font-cute text-lg font-bold">{label}</span>}
    </div>
  );
};

export default Hole;