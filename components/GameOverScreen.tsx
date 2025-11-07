
import React from 'react';
import { GameStats } from '../types';

interface GameOverScreenProps {
  stats: GameStats;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ stats, onRestart }) => {
  return (
    <div className="bg-white/30 backdrop-blur-sm p-8 rounded-2xl shadow-lg text-center text-gray-800 animate-fade-in w-full max-w-md">
      <h2 className="text-4xl font-bold mb-4">Kết thúc!</h2>
      <div className="grid grid-cols-3 gap-4 text-2xl mb-8">
        <div>
          <p className="font-bold">{stats.score}</p>
          <p className="text-sm">Điểm</p>
        </div>
        <div>
          <p className="font-bold">{stats.accuracy.toFixed(1)}%</p>
          <p className="text-sm">Chính xác</p>
        </div>
        <div>
          <p className="font-bold">{stats.wpm}</p>
          <p className="text-sm">WPM</p>
        </div>
      </div>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-blue-500 text-white font-bold text-xl rounded-lg shadow-md hover:bg-blue-600 transform hover:scale-105 transition-transform duration-200"
      >
        Chơi lại
      </button>
    </div>
  );
};

export default GameOverScreen;
