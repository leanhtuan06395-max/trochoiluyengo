
import { Level } from './types';

export const LEVELS: Level[] = [
  { name: 'Bài 1: Hàng phím cơ sở', keys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';'] },
  { name: 'Bài 2: Hàng phím trên', keys: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'] },
  { name: 'Bài 3: Hàng phím dưới', keys: ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'] },
  { name: 'Bài 4: Tất cả các phím chữ', keys: 'abcdefghijklmnopqrstuvwxyz'.split('') },
];

export const GAME_CONFIG = {
  INITIAL_LIVES: 5,
  LILY_PAD_SPEED: 1, // Pixels per frame
  SPAWN_INTERVAL: 1500, // Milliseconds
};

export const KEYBOARD_LAYOUT = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
];

export const FINGER_COLORS: { [key: string]: string } = {
  // Left Hand
  'q': 'bg-pink-400', 'a': 'bg-pink-400', 'z': 'bg-pink-400', // Pinky
  'w': 'bg-purple-400', 's': 'bg-purple-400', 'x': 'bg-purple-400', // Ring
  'e': 'bg-blue-400', 'd': 'bg-blue-400', 'c': 'bg-blue-400', // Middle
  'r': 'bg-green-400', 'f': 'bg-green-400', 'v': 'bg-green-400', // Index
  't': 'bg-green-400', 'g': 'bg-green-400', 'b': 'bg-green-400', // Index
  // Right Hand
  'y': 'bg-green-400', 'h': 'bg-green-400', 'n': 'bg-green-400', // Index
  'u': 'bg-green-400', 'j': 'bg-green-400', 'm': 'bg-green-400', // Index
  'i': 'bg-blue-400', 'k': 'bg-blue-400', ',': 'bg-blue-400', // Middle
  'o': 'bg-purple-400', 'l': 'bg-purple-400', '.': 'bg-purple-400', // Ring
  'p': 'bg-pink-400', ';': 'bg-pink-400', '/': 'bg-pink-400', // Pinky
};

export const BASE_KEY_STYLE = "h-12 w-12 md:h-14 md:w-14 flex items-center justify-center m-1 rounded-lg font-bold text-xl uppercase shadow-md transition-all duration-100";
