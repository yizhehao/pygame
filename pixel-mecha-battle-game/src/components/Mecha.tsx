import React from 'react';

interface MechaProps {
  position: { x: number; y: number };
  isAttacking: boolean;
  isDefending: boolean;
  isMoving: boolean;
  direction: 'left' | 'right';
  color: 'primary' | 'secondary';
}

const Mecha: React.FC<MechaProps> = ({
  position,
  isAttacking,
  isDefending,
  isMoving,
  direction,
  color,
}) => {
  // Determine animation classes
  const animationClasses = [];
  if (isMoving) animationClasses.push('animate-walk');
  if (isAttacking) animationClasses.push('animate-attack');
  if (isDefending) animationClasses.push('animate-defend');

  // Determine color classes
  const colorClasses = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
  };

  // Determine direction classes
  const directionClasses = direction === 'left' ? 'scale-x-[-1]' : '';

  return (
    <div
      className={`absolute pixel-art ${animationClasses.join(' ')} ${directionClasses}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: '60px',
        height: '80px',
      }}
    >
      {/* Mecha body */}
      <div className="relative w-full h-full">
        {/* Head */}
        <div className={`absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-12 ${colorClasses[color]} rounded-sm`} />
        
        {/* Body */}
        <div className={`absolute top-12 left-1/2 transform -translate-x-1/2 w-16 h-20 ${colorClasses[color]} rounded-sm`} />
        
        {/* Arms */}
        <div className={`absolute top-16 left-0 w-8 h-12 ${colorClasses[color]} rounded-sm`} />
        <div className={`absolute top-16 right-0 w-8 h-12 ${colorClasses[color]} rounded-sm`} />
        
        {/* Legs */}
        <div className={`absolute top-32 left-4 w-8 h-20 ${colorClasses[color]} rounded-sm`} />
        <div className={`absolute top-32 right-4 w-8 h-20 ${colorClasses[color]} rounded-sm`} />
        
        {/* Eyes */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          <div className="w-2 h-2 bg-white rounded-full" />
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
        
        {/* Antennas */}
        <div className="absolute top-0 left-1/4 w-1 h-4 bg-light" />
        <div className="absolute top-0 right-1/4 w-1 h-4 bg-light" />
      </div>
    </div>
  );
};

export default Mecha;