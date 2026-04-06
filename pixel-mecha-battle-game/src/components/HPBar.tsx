import React from 'react';

interface HPBarProps {
  hp: number;
  label: string;
  color: string;
}

const HPBar: React.FC<HPBarProps> = ({ hp, label, color }) => {
  return (
    <div className="hp-bar-container">
      <div className="flex justify-between items-center mb-1">
        <span className="text-white text-xs font-pixel">{label}</span>
        <span className="text-white text-xs font-pixel">{hp}%</span>
      </div>
      <div className="w-full h-4 bg-gray-700 rounded-sm overflow-hidden border-2 border-gray-600">
        <div
          className="h-full transition-all duration-300 ease-out"
          style={{
            width: `${hp}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
};

export default HPBar;