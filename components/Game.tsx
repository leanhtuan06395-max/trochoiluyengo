
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Level, LilyPad, GameStats, KeyPressFeedback } from '../types';
import { GAME_CONFIG } from '../constants';
import VirtualKeyboard from './VirtualKeyboard';
import Frog from './Frog';

interface GameProps {
  level: Level;
  onGameOver: (stats: GameStats) => void;
}

const Game: React.FC<GameProps> = ({ level, onGameOver }) => {
  const [lilyPads, setLilyPads] = useState<LilyPad[]>([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(GAME_CONFIG.INITIAL_LIVES);
  const [isJumping, setIsJumping] = useState(false);
  const [keyFeedback, setKeyFeedback] = useState<KeyPressFeedback | null>(null);

  const gameAreaRef = useRef<HTMLDivElement>(null);
  const nextLilyPadId = useRef(0);
  const startTime = useRef(Date.now());
  const correctPresses = useRef(0);
  const totalPresses = useRef(0);

  const handleGameOver = useCallback(() => {
    const durationMinutes = (Date.now() - startTime.current) / 60000;
    const wpm = durationMinutes > 0 ? Math.round((correctPresses.current / 5) / durationMinutes) : 0;
    const accuracy = totalPresses.current > 0 ? (correctPresses.current / totalPresses.current) * 100 : 0;
    onGameOver({ score, accuracy, wpm });
  }, [onGameOver, score]);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    const pressedKey = event.key.toLowerCase();
    
    // For semi-colon key
    const targetKey = event.key === ';' ? ';' : pressedKey;

    if (!level.keys.includes(targetKey)) {
      return;
    }
    
    totalPresses.current += 1;

    // Find the lowest lily pad with the matching character
    const matchingPads = lilyPads
      .filter(p => p.char.toLowerCase() === targetKey)
      .sort((a, b) => b.y - a.y);
    
    const targetPad = matchingPads[0];

    if (targetPad) {
      correctPresses.current += 1;
      setScore(s => s + 10);
      setLilyPads(prev => prev.filter(p => p.id !== targetPad.id));
      setIsJumping(true);
      setTimeout(() => setIsJumping(false), 150);
      setKeyFeedback({ key: targetKey, correct: true });
    } else {
      setKeyFeedback({ key: targetKey, correct: false });
    }
    setTimeout(() => setKeyFeedback(null), 200);

  }, [lilyPads, level.keys]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  // Game Loop
  useEffect(() => {
    const gameLoop = setInterval(() => {
      if (!gameAreaRef.current) return;
      const gameHeight = gameAreaRef.current.clientHeight;

      setLilyPads(prev => {
        let lifeLost = false;
        const updatedPads = prev
          .map(pad => ({ ...pad, y: pad.y + GAME_CONFIG.LILY_PAD_SPEED }))
          .filter(pad => {
            if (pad.y > gameHeight - 120) { // Frog position offset
              lifeLost = true;
              return false;
            }
            return true;
          });
        
        if (lifeLost) {
          setLives(l => {
            const newLives = l - 1;
            if (newLives <= 0) {
              handleGameOver();
            }
            return newLives;
          });
        }
        return updatedPads;
      });
    }, 16); // ~60 FPS

    return () => clearInterval(gameLoop);
  }, [handleGameOver]);

  // Lily Pad Spawner
  useEffect(() => {
    const spawner = setInterval(() => {
      if (!gameAreaRef.current) return;
      const gameWidth = gameAreaRef.current.clientWidth;
      const randomChar = level.keys[Math.floor(Math.random() * level.keys.length)];
      const randomX = Math.random() * (gameWidth - 100) + 50;

      const newPad: LilyPad = {
        id: nextLilyPadId.current++,
        char: randomChar,
        x: randomX,
        y: -50,
      };
      setLilyPads(prev => [...prev, newPad]);
    }, GAME_CONFIG.SPAWN_INTERVAL);

    return () => clearInterval(spawner);
  }, [level.keys]);
  
  if (lives <= 0) return null;

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4" ref={gameAreaRef}>
      <div className="w-full max-w-4xl flex justify-between items-center text-white text-2xl font-bold p-4 bg-black/20 rounded-xl">
        <div>Điểm: {score}</div>
        <div>
          Mạng: {'❤️'.repeat(lives)}
        </div>
      </div>
      
      <div className="relative flex-grow w-full max-w-4xl">
        {lilyPads.map(pad => (
          <div
            key={pad.id}
            className="absolute w-20 h-20 bg-green-700/80 rounded-full flex items-center justify-center transition-transform duration-100"
            style={{ left: `${pad.x}px`, top: `${pad.y}px`, transform: 'translateX(-50%)' }}
          >
            <div className="w-16 h-16 bg-lime-500 rounded-full flex items-center justify-center">
              <span className="text-4xl font-bold text-white uppercase">{pad.char}</span>
            </div>
          </div>
        ))}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
          <Frog isJumping={isJumping} />
        </div>
      </div>

      <div className="mt-4">
        <VirtualKeyboard levelKeys={level.keys} feedback={keyFeedback} />
      </div>
    </div>
  );
};

export default Game;
