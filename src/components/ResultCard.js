import React from 'react';
import '../styles/ResultCard.css';

const LABELS = {
  rock:     { label: 'Rock',     emoji: '✊' },
  paper:    { label: 'Paper',    emoji: '✋' },
  scissors: { label: 'Scissors', emoji: '✌' },
};

const RESULT_TEXT = {
  win:  'You Win!',
  lose: 'You Lose!',
  draw: 'Draw!',
};

function ResultCard({ playerChoice, computerChoice, result, playing }) {
  if (playing) {
    return (
      <div className="result-card result-card--thinking">
        <div className="thinking-dots">
          <span></span><span></span><span></span>
        </div>
        <p className="thinking-text">AI is thinking...</p>
      </div>
    );
  }

  if (!playerChoice) {
    return (
      <div className="result-card result-card--empty">
        <p className="empty-text">Pick a move to start playing</p>
      </div>
    );
  }

  return (
    <div className={`result-card result-card--${result}`}>
      <div className="versus-row">
        <div className="versus-side">
          <span className="versus-emoji">{LABELS[playerChoice].emoji}</span>
          <span className="versus-name">You</span>
          <span className="versus-choice">{LABELS[playerChoice].label}</span>
        </div>

        <span className="versus-divider">VS</span>

        <div className="versus-side">
          <span className="versus-emoji">{computerChoice ? LABELS[computerChoice].emoji : '?'}</span>
          <span className="versus-name">AI</span>
          <span className="versus-choice">{computerChoice ? LABELS[computerChoice].label : '...'}</span>
        </div>
      </div>

      {result && (
        <div className={`result-outcome result-outcome--${result}`}>
          {RESULT_TEXT[result]}
        </div>
      )}
    </div>
  );
}

export default ResultCard;
