import React from 'react';

export default function Tile({ letter, status }) {
  return (
    <div className={`tile ${status || ''}`}>
      {letter ? letter.toUpperCase() : ''}
    </div>
  );
}