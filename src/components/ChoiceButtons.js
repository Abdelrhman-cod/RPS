import React from 'react';
import '../styles/ChoiceButtons.css';

const CHOICES = [
  { value: 'rock',     label: 'Rock',     emoji: '✊' },
  { value: 'paper',    label: 'Paper',    emoji: '✋' },
  { value: 'scissors', label: 'Scissors', emoji: '✌' },
];

function ChoiceButtons({ onChoice, disabled }) {
  return (
    <div className="choice-buttons">
      {CHOICES.map(({ value, label, emoji }) => (
        <button
          key={value}
          className="choice-btn"
          onClick={() => onChoice(value)}
          disabled={disabled}
          aria-label={label}
        >
          <span className="choice-emoji">{emoji}</span>
          <span className="choice-label">{label}</span>
        </button>
      ))}
    </div>
  );
}

export default ChoiceButtons;
