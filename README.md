# Rock Paper Scissors — React Project

## Project Structure

```
rps-game/
├── public/
│   └── index.html              ← Entry HTML page
├── src/
│   ├── index.js                ← React entry point (renders App)
│   ├── App.js                  ← Root component (game logic)
│   ├── components/
│   │   ├── Header.js           ← Title & subtitle
│   │   ├── Controls.js         ← Theme toggle + difficulty selector
│   │   ├── ChoiceButtons.js    ← Rock / Paper / Scissors buttons
│   │   ├── ResultCard.js       ← Shows round result
│   │   └── ScoreBoard.js       ← Score display + reset button
│   └── styles/
│       ├── index.css           ← Global styles & CSS variables
│       ├── App.css             ← Root app layout
│       ├── Header.css
│       ├── Controls.css
│       ├── ChoiceButtons.css
│       ├── ResultCard.css
│       └── ScoreBoard.css
└── package.json

```

## How to Run

1. Make sure you have **Node.js** installed (https://nodejs.org)

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser at: **http://localhost:3000**

## Features

- Rock / Paper / Scissors gameplay
- 3 difficulty levels: Easy, Medium, Hard
- Light / Dark theme toggle
- Score tracking (saved to localStorage)
- Animated result card
- Fully separated components and CSS files

## Component Responsibilities

| File | Responsibility |
|---|---|
| `App.js` | Game state, logic, and score management |
| `Header.js` | Display the game title |
| `Controls.js` | Theme + difficulty inputs |
| `ChoiceButtons.js` | Player move selection |
| `ResultCard.js` | Display round outcome |
| `ScoreBoard.js` | Running score + reset |
"# RPS" 
"# RPS" 
"# RPS" 
