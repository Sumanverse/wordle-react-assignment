export const WORDS = [
  'apple', 'brave', 'crane', 'drive', 'eagle', 
  'flame', 'grape', 'house', 'image', 'juice', 
  'knife', 'lemon', 'music', 'night', 'ocean', 
  'piano', 'queen', 'react', 'state', 'train'
];

export function getRandomWord() {
  const randomIndex = Math.floor(Math.random() * WORDS.length);
  return WORDS[randomIndex];
}