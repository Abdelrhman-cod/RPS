import React from 'react';
import '../styles/Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-icon">✊</div>
      <h1 className="header-title">Rock Paper Scissors</h1>
      <p className="header-subtitle">Challenge the AI</p>
    </header>
  );
}

export default Header;
