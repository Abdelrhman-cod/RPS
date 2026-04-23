import React from 'react';
import '../styles/Controls.css';

function Controls({ theme, difficulty, onThemeChange, onDifficultyChange }) {
  return (
    <div className="controls">
      <button className="btn btn-theme" onClick={onThemeChange}>
        {theme === 'dark' ? '☀ Light Mode' : '☾ Dark Mode'}
      </button>

      <div className="difficulty-wrapper">
        <label className="difficulty-label" htmlFor="difficulty">
          Difficulty
        </label>
        <select
          id="difficulty"
          className="difficulty-select"
          value={difficulty}
          onChange={(e) => onDifficultyChange(e.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>
    </div>
  );
}

export default Controls;
