import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import Mecha from './components/Mecha';
import HPBar from './components/HPBar';

interface MechaState {
  position: { x: number; y: number };
  hp: number;
  isAttacking: boolean;
  isDefending: boolean;
  isMoving: boolean;
  direction: 'left' | 'right';
}

interface GameState {
  mecha1: MechaState;
  mecha2: MechaState;
  gameOver: boolean;
  winner: 'mecha1' | 'mecha2' | null;
}

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    mecha1: {
      position: { x: 200, y: 300 },
      hp: 100,
      isAttacking: false,
      isDefending: false,
      isMoving: false,
      direction: 'right',
    },
    mecha2: {
      position: { x: 600, y: 300 },
      hp: 100,
      isAttacking: false,
      isDefending: false,
      isMoving: false,
      direction: 'left',
    },
    gameOver: false,
    winner: null,
  });

  // Handle keyboard input
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameState.gameOver) return;

    setGameState(prev => {
      let newState = { ...prev };
      const mecha1 = { ...prev.mecha1 };
      const mecha2 = { ...prev.mecha2 };

      // Mecha 1 controls: WASD for movement, Q for attack, E for defend
      if (e.key === 'w') {
        mecha1.position.y = Math.max(100, mecha1.position.y - 5);
        mecha1.isMoving = true;
      } else if (e.key === 's') {
        mecha1.position.y = Math.min(400, mecha1.position.y + 5);
        mecha1.isMoving = true;
      } else if (e.key === 'a') {
        mecha1.position.x = Math.max(100, mecha1.position.x - 5);
        mecha1.direction = 'left';
        mecha1.isMoving = true;
      } else if (e.key === 'd') {
        mecha1.position.x = Math.min(400, mecha1.position.x + 5);
        mecha1.direction = 'right';
        mecha1.isMoving = true;
      } else if (e.key === 'q' && !mecha1.isAttacking) {
        mecha1.isAttacking = true;
        // Check if attack hits mecha2
        const distance = Math.sqrt(
          Math.pow(mecha1.position.x - mecha2.position.x, 2) +
          Math.pow(mecha1.position.y - mecha2.position.y, 2)
        );
        if (distance < 100) {
          const damage = mecha2.isDefending ? 5 : 15;
          mecha2.hp = Math.max(0, mecha2.hp - damage);
          if (mecha2.hp === 0) {
            newState.gameOver = true;
            newState.winner = 'mecha1';
          }
        }
        // Reset attack after animation
        setTimeout(() => {
          setGameState(prev => ({
            ...prev,
            mecha1: { ...prev.mecha1, isAttacking: false }
          }));
        }, 300);
      } else if (e.key === 'e' && !mecha1.isDefending) {
        mecha1.isDefending = true;
        // Reset defend after animation
        setTimeout(() => {
          setGameState(prev => ({
            ...prev,
            mecha1: { ...prev.mecha1, isDefending: false }
          }));
        }, 300);
      }

      // Mecha 2 controls: Arrow keys for movement, L for attack, P for defend
      if (e.key === 'ArrowUp') {
        mecha2.position.y = Math.max(100, mecha2.position.y - 5);
        mecha2.isMoving = true;
      } else if (e.key === 'ArrowDown') {
        mecha2.position.y = Math.min(400, mecha2.position.y + 5);
        mecha2.isMoving = true;
      } else if (e.key === 'ArrowLeft') {
        mecha2.position.x = Math.max(500, mecha2.position.x - 5);
        mecha2.direction = 'left';
        mecha2.isMoving = true;
      } else if (e.key === 'ArrowRight') {
        mecha2.position.x = Math.min(800, mecha2.position.x + 5);
        mecha2.direction = 'right';
        mecha2.isMoving = true;
      } else if (e.key === 'l' && !mecha2.isAttacking) {
        mecha2.isAttacking = true;
        // Check if attack hits mecha1
        const distance = Math.sqrt(
          Math.pow(mecha2.position.x - mecha1.position.x, 2) +
          Math.pow(mecha2.position.y - mecha1.position.y, 2)
        );
        if (distance < 100) {
          const damage = mecha1.isDefending ? 5 : 15;
          mecha1.hp = Math.max(0, mecha1.hp - damage);
          if (mecha1.hp === 0) {
            newState.gameOver = true;
            newState.winner = 'mecha2';
          }
        }
        // Reset attack after animation
        setTimeout(() => {
          setGameState(prev => ({
            ...prev,
            mecha2: { ...prev.mecha2, isAttacking: false }
          }));
        }, 300);
      } else if (e.key === 'p' && !mecha2.isDefending) {
        mecha2.isDefending = true;
        // Reset defend after animation
        setTimeout(() => {
          setGameState(prev => ({
            ...prev,
            mecha2: { ...prev.mecha2, isDefending: false }
          }));
        }, 300);
      }

      return {
        ...newState,
        mecha1,
        mecha2,
      };
    });
  }, [gameState.gameOver]);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    setGameState(prev => {
      let newState = { ...prev };
      const mecha1 = { ...prev.mecha1 };
      const mecha2 = { ...prev.mecha2 };

      // Reset movement flags
      if (['w', 's', 'a', 'd'].includes(e.key)) {
        mecha1.isMoving = false;
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        mecha2.isMoving = false;
      }

      return {
        ...newState,
        mecha1,
        mecha2,
      };
    });
  }, []);

  // Add event listeners
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  // Reset game
  const resetGame = () => {
    setGameState({
      mecha1: {
        position: { x: 200, y: 300 },
        hp: 100,
        isAttacking: false,
        isDefending: false,
        isMoving: false,
        direction: 'right',
      },
      mecha2: {
        position: { x: 600, y: 300 },
        hp: 100,
        isAttacking: false,
        isDefending: false,
        isMoving: false,
        direction: 'left',
      },
      gameOver: false,
      winner: null,
    });
  };

  return (
    <div className="game-container w-full h-full bg-dark flex flex-col">
      <div className="game-header text-white text-center p-4">
        <h1 className="text-2xl font-pixel">PIXEL MECHA BATTLE</h1>
      </div>
      <div className="game-arena relative flex-1 overflow-hidden">
        {/* HP Bars */}
        <div className="absolute top-4 left-4 w-1/3">
          <HPBar hp={gameState.mecha1.hp} label="MECHA 1" color="#FF6B6B" />
        </div>
        <div className="absolute top-4 right-4 w-1/3">
          <HPBar hp={gameState.mecha2.hp} label="MECHA 2" color="#4ECDC4" />
        </div>

        {/* Mecha Characters */}
        <Mecha
          position={gameState.mecha1.position}
          isAttacking={gameState.mecha1.isAttacking}
          isDefending={gameState.mecha1.isDefending}
          isMoving={gameState.mecha1.isMoving}
          direction={gameState.mecha1.direction}
          color="primary"
        />
        <Mecha
          position={gameState.mecha2.position}
          isAttacking={gameState.mecha2.isAttacking}
          isDefending={gameState.mecha2.isDefending}
          isMoving={gameState.mecha2.isMoving}
          direction={gameState.mecha2.direction}
          color="secondary"
        />

        {/* Game Over Screen */}
        {gameState.gameOver && (
          <div className="absolute inset-0 bg-dark bg-opacity-80 flex flex-col items-center justify-center">
            <h2 className="text-3xl text-white font-pixel mb-8">GAME OVER</h2>
            <h3 className="text-2xl text-white font-pixel mb-8">
              {gameState.winner === 'mecha1' ? 'MECHA 1 WINS!' : 'MECHA 2 WINS!'}
            </h3>
            <button
              onClick={resetGame}
              className="bg-primary hover:bg-primary/80 text-white font-pixel py-2 px-4 rounded"
            >
              PLAY AGAIN
            </button>
          </div>
        )}

        {/* Controls */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-between px-4 text-white text-xs">
          <div>
            <p>MECHA 1: WASD to move, Q to attack, E to defend</p>
          </div>
          <div>
            <p>MECHA 2: Arrow keys to move, L to attack, P to defend</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;