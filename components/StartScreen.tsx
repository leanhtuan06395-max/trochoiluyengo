
import React from 'react';
import { LEVELS } from '../constants';

interface StartScreenProps {
  onStartGame: (level: number) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStartGame }) => {
  return (
    <div className="bg-white/30 backdrop-blur-sm p-8 rounded-2xl shadow-lg text-center text-gray-800 animate-fade-in">
      <h2 className="text-3xl font-bold mb-4">Chọn cấp độ</h2>
      <div className="flex flex-col space-y-4">
        {LEVELS.map((level, index) => (
          <button
            key={index}
            onClick={() => onStartGame(index)}
            className="px-6 py-3 bg-green-500 text-white font-bold rounded-lg shadow-md hover:bg-green-600 transform hover:scale-105 transition-transform duration-200"
          >
            {level.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StartScreen;
