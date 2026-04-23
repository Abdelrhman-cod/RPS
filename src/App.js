import React, { useState, useEffect } from 'react';
import './styles/App.css';

import Header from './components/Header';
import Controls from './components/Controls';
import ChoiceButtons from './components/ChoiceButtons';
import ResultCard from './components/ResultCard';
import ScoreBoard from './components/ScoreBoard';

const COUNTER = { rock: 'paper', paper: 'scissors', scissors: 'rock' };
const CHOICES = ['rock', 'paper', 'scissors'];

function getComputerChoice(playerChoice, difficulty) {
  const random = () => CHOICES[Math.floor(Math.random() * 3)];

  if (difficulty === 'easy') return random();
  if (difficulty === 'medium') return Math.random() > 0.5 ? COUNTER[playerChoice] : random();
  return COUNTER[playerChoice]; // hard — always counters
}

function determineResult(player, computer) {
  if (player === computer) return 'draw';
  if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissors' && computer === 'paper')
  ) {
    return 'win';
  }
  return 'lose';
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('rps_theme') || 'dark');
  const [difficulty, setDifficulty] = useState(() => localStorage.getItem('rps_diff') || 'medium');
  const [score, setScore] = useState(() => {
    try {
      const saved = localStorage.getItem('rps_score');
      return saved ? JSON.parse(saved) : { player: 0, computer: 0 };
    } catch {
      return { player: 0, computer: 0 };
    }
  });

  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);   // 'win' | 'lose' | 'draw' | null
  const [playing, setPlaying] = useState(false);

  // Persist to localStorage
  useEffect(() => { localStorage.setItem('rps_theme', theme); }, [theme]);
  useEffect(() => { localStorage.setItem('rps_diff', difficulty); }, [difficulty]);
  useEffect(() => { localStorage.setItem('rps_score', JSON.stringify(score)); }, [score]);

  const handleChoice = (choice) => {
    if (playing) return;
    setPlaying(true);
    setResult(null);
    setPlayerChoice(choice);
    setComputerChoice(null);

    setTimeout(() => {
      const computer = getComputerChoice(choice, difficulty);
      const outcome = determineResult(choice, computer);

      setComputerChoice(computer);
      setResult(outcome);
      setPlaying(false);

      if (outcome === 'win') {
        setScore(prev => ({ ...prev, player: prev.player + 1 }));
      } else if (outcome === 'lose') {
        setScore(prev => ({ ...prev, computer: prev.computer + 1 }));
      }
    }, 700);
  };

  const handleReset = () => {
    setScore({ player: 0, computer: 0 });
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
    localStorage.removeItem('rps_score');
  };

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <Header />

        <Controls
          theme={theme}
          difficulty={difficulty}
          onThemeChange={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
          onDifficultyChange={setDifficulty}
        />

        <ChoiceButtons onChoice={handleChoice} disabled={playing} />

        <ResultCard
          playerChoice={playerChoice}
          computerChoice={computerChoice}
          result={result}
          playing={playing}
        />

        <ScoreBoard score={score} onReset={handleReset} />
      </div>
    </div>
  );
}

export default App;
