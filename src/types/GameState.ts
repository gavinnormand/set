import { generateShuffledCards, type Card, type Cards } from "./Card";

export type GameState = {
  stage: "PRE_GAME" | "PLAYER_SELECT" | "SEARCHING" | "SETTING" | "POST_GAME";
  message: {
    text: string;
    type: "success" | "error" | "neutral";
  } | null;
  board: Card[];
  deck: Card[];
  selectedCards: Card[];
  score: Map<number, number>;
  players: number;
};

export function generatePreGameState(): GameState {
  const cards: Cards = generateShuffledCards();
  return {
    stage: "PRE_GAME",
    message: null,
    board: cards.board,
    deck: cards.deck,
    selectedCards: [],
    score: new Map<number, number>(),
    players: 0,
  };
}
