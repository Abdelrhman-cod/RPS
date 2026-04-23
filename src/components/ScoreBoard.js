import React from 'react';
import '../styles/ScoreBoard.css';

function ScoreBoard({ score, onReset }) {
  return (
    <div className="scoreboard">
      <div className="score-grid">
        <div className="score-cell">
          <span className="score-label">You</span>
          <span className="score-number">{score.player}</span>
        </div>
        <div className="score-divider">—</div>
        <div className="score-cell">
          <span className="score-label">AI</span>
          <span className="score-number">{score.computer}</span>
        </div>
      </div>

      <button className="btn btn-reset" onClick={onReset}>
        Reset Scores
      </button>
    </div>
  );
}

export default ScoreBoard;
