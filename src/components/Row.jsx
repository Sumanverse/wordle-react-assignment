import React from 'react';
import Tile from './Tile';

export default function Row({ guess, currentGuess }) {
  if (guess) {
    return (
      <div className="row submitted">
        {guess.map((item, i) => (
          <Tile key={i} letter={item.letter} status={item.status} />
        ))}
      </div>
    );
  }

  if (currentGuess !== undefined) {
    const letters = currentGuess.split('');
    const emptyTiles = Array.from({ length: 5 - letters.length });

    return (
      <div className="row current">
        {letters.map((char, i) => (
          <Tile key={i} letter={char} status="taping" />
        ))}
        {emptyTiles.map((_, i) => (
          <Tile key={i} letter="" status="empty" />
        ))}
      </div>
    );
  }

  return (
    <div className="row empty">
      {Array.from({ length: 5 }).map((_, i) => (
        <Tile key={i} letter="" status="empty" />
      ))}
    </div>
  );
}