
import React, { useState, useCallback } from 'react';
import Game from './components/Game';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import { GameStats, GameState } from './types';
import { LEVELS } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [level, setLevel] = useState<number>(0);
  const [gameStats, setGameStats] = useState<GameStats>({ score: 0, accuracy: 0, wpm: 0 });

  const handleStartGame = useCallback((selectedLevel: number) => {
    setLevel(selectedLevel);
    setGameState('playing');
  }, []);

  const handleGameOver = useCallback((stats: GameStats) => {
    setGameStats(stats);
    setGameState('gameover');
  }, []);

  const handleRestart = useCallback(() => {
    setGameState('start');
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case 'playing':
        return <Game level={LEVELS[level]} onGameOver={handleGameOver} />;
      case 'gameover':
        return <GameOverScreen stats={gameStats} onRestart={handleRestart} />;
      case 'start':
      default:
        return <StartScreen onStartGame={handleStartGame} />;
    }
  };

  return (
    <div className="w-screen h-screen bg-gradient-to-b from-sky-400 to-emerald-600 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute top-0 left-0 w-full p-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>
          🐸 Ếch Nhảy Chữ 🎯
        </h1>
        <p className="text-white text-lg">Luyện gõ 10 ngón</p>
      </div>
      <main className="w-full h-full flex items-center justify-center">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
