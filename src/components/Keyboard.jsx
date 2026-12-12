import React from 'react';

const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['ENTER', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'BACKSPACE']
];

export default function Keyboard({ usedKeys, handleKeyup }) {
  return (
    <div className="keyboard">
      {KEYBOARD_ROWS.map((row, rIdx) => (
        <div className="keyboard-row" key={rIdx}>
          {row.map((key) => {
            const status = usedKeys[key] || '';
            const isWide = key === 'ENTER' || key === 'BACKSPACE';
            return (
              <button
                key={key}
                className={`key ${status} ${isWide ? 'wide' : ''}`}
                onClick={() => handleKeyup(key)}
              >
                {key === 'BACKSPACE' ? '⌫' : key.toUpperCase()}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
