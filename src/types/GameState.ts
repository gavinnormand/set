import { generateShuffledCards, type Card, type Cards } from "./Card";

export type GameState = {
  stage: "PRE_GAME" | "GAME" | "POST_GAME";
  message: {
    text: string;
    type: "success" | "error" | "neutral";
  } | null;
  board: Card[];
  deck: Card[];
  selectedCards: Card[];
};

export function generateBeginningGameState(): GameState {
  const cards: Cards = generateShuffledCards();
  return {
    stage: "PRE_GAME",
    message: null,
    board: cards.board,
    deck: cards.deck,
    selectedCards: [],
  };
}
