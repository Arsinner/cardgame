import { useState, useEffect } from "react";

export const useGameLogic = (cardValues) => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const initializeGame = () => {
    // shuffle

    const shuffled = shuffleArray(cardValues);

    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));

    setCards(finalCards);

    setMoves(0);
    setScore(0);
    setFlippedCards([]);
    setMatchedCards([]);
    setIsLocked(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (card) => {
    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      flippedCards.length === 2
    ) {
      return;
    }

    const newCards = cards.map((mappedCard) => {
      if (mappedCard.id === card.id) {
        return { ...mappedCard, isFlipped: true };
      } else {
        return mappedCard;
      }
    });
    setCards(newCards);

    // taking the card that was flipped and using a array to check the emoji of
    // the card with the new one added to the array which will be
    // the second card chosen by player
    // flippedCards being the first flipped card and newFlippedCard the second
    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);
    if (flippedCards.length === 1) {
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];
      if (firstCard.value === card.value) {
        setTimeout(() => {
          setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
          setScore((prev) => prev + 1);
          setCards((prev) =>
            prev.map((mappedPrev) => {
              if (mappedPrev.id === card.id || mappedPrev.id === firstCard.id) {
                return { ...mappedPrev, isMatched: true };
              } else {
                return mappedPrev;
              }
            }),
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        //flip back cards if not matched
        setTimeout(() => {
          const flippedBackCard = newCards.map((mappedNewCard) => {
            if (
              newFlippedCards.includes(mappedNewCard.id) ||
              mappedNewCard.id === card.id
            ) {
              return { ...mappedNewCard, isFlipped: false };
            } else {
              return mappedNewCard;
            }
          });
          setCards(flippedBackCard);
          setFlippedCards([]);
          setIsLocked(false);
        }, 600);
      }

      // counting the amount of moves the player has made by getting
      // every single match tries they make
      setMoves((prev) => prev + 1);
    }
  };

  const isGameComplete = matchedCards.length === cardValues.length;

  return {
    cards,
    score,
    moves,
    isGameComplete,
    initializeGame,
    handleCardClick,
  };
};
