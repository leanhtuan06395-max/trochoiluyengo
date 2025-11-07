
import React from 'react';
import { KEYBOARD_LAYOUT, FINGER_COLORS, BASE_KEY_STYLE } from '../constants';
import { KeyPressFeedback } from '../types';

interface VirtualKeyboardProps {
  levelKeys: string[];
  feedback?: KeyPressFeedback | null;
}

const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ levelKeys, feedback }) => {
  return (
    <div className="p-2 bg-gray-900/20 rounded-xl">
      {KEYBOARD_LAYOUT.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center">
          {row.map((key) => {
            const isLevelKey = levelKeys.includes(key);
            const isPressed = feedback?.key.toLowerCase() === key;
            
            let keyStyle = FINGER_COLORS[key] || 'bg-gray-600';
            if (!isLevelKey) {
                keyStyle = 'bg-gray-700 opacity-50';
            }
            
            let animationStyle = '';
            if (isPressed) {
                animationStyle = feedback?.correct 
                    ? 'transform scale-125 bg-green-500'
                    : 'transform scale-125 bg-red-500 animate-shake';
            }

            return (
              <div
                key={key}
                className={`${BASE_KEY_STYLE} ${keyStyle} text-white ${animationStyle}`}
              >
                {key}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default VirtualKeyboard;
