import React, { useState } from 'react';
import { getRandomWord } from './data/words';
import { useWordle } from './hooks/useWordle';
import Board from './components/Board';
import Keyboard from './components/Keyboard';

export default function App() {
  const [solution] = useState(() => getRandomWord());
  const { turn, currentGuess, guesses, isCorrect, usedKeys, handleKeyup } = useWordle(solution);

  return (
    <div className="app-container">
      <header className="header">
        <h1>WORDLE REACT</h1>
      </header>

      <Board guesses={guesses} currentGuess={currentGuess} turn={turn} />

      <Keyboard usedKeys={usedKeys} handleKeyup={handleKeyup} />

      {(isCorrect || turn >= 6) && (
        <div className="modal-overlay">
          <div className="modal-content">
            {isCorrect ? (
              <h2>🎉 Magnificent! You Won!</h2>
            ) : (
              <h2>💥 Game Over</h2>
            )}
            <p>The solution word was: <strong>{solution.toUpperCase()}</strong></p>
          </div>
        </div>
      )}
    </div>
  );
}
