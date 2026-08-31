import { useState, useEffect } from 'react';
import { checkGuess } from '../utils/checkGuess';

export function useWordle(solution) {
  const [turn, setTurn] = useState(0);
  const [currentGuess, setCurrentGuess] = useState('');
  const [guesses, setGuesses] = useState(Array(6).fill(null));
  const [isCorrect, setIsCorrect] = useState(false);
  const [usedKeys, setUsedKeys] = useState({});

  const handleKeyup = (key) => {
    if (isCorrect || turn >= 6) return;

    const keyLower = key.toLowerCase();

    if (key === 'Enter' || key === 'ENTER') {
      if (currentGuess.length !== 5) return;

      const formatted = checkGuess(currentGuess, solution);

      setGuesses((prev) => {
        const updated = [...prev];
        updated[turn] = formatted;
        return updated;
      });

      setUsedKeys((prev) => {
        const updated = { ...prev };
        formatted.forEach(({ letter, status }) => {
          const currentStatus = updated[letter];
          if (status === 'correct') {
            updated[letter] = 'correct';
          } else if (status === 'present' && currentStatus !== 'correct') {
            updated[letter] = 'present';
          } else if (status === 'absent' && !currentStatus) {
            updated[letter] = 'absent';
          }
        });
        return updated;
      });

      if (currentGuess.toLowerCase() === solution.toLowerCase()) {
        setIsCorrect(true);
      }

      setTurn((prev) => prev + 1);
      setCurrentGuess('');
    } else if (key === 'Backspace' || key === 'BACKSPACE') {
      setCurrentGuess((prev) => prev.slice(0, -1));
    } else if (/^[a-zA-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((prev) => prev + keyLower);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => handleKeyup(e.key);
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, turn, isCorrect, solution]);

  return { turn, currentGuess, guesses, isCorrect, usedKeys, handleKeyup };
}
