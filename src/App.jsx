import { GameHeader } from "./component/GameHeader";
import { Card } from "./component/Card";
import { useEffect } from "react";
import { useState } from "react";
import { WinMessage } from "./component/WinMessage";
import { useGameLogic } from "./hooks/useGameLogic";

const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
];

function App() {

  const {cards, score, moves, isGameComplete, initializeGame, handleCardClick} = useGameLogic(cardValues)

  return (
    <div className="app">
      <GameHeader score={score} move={moves} onReset={initializeGame} />
      {isGameComplete && <WinMessage moves={moves} />}
      <div className="cards-grid">
        {cards.map((card) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;
