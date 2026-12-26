import type { Card } from "../types/Card";
import { COLORS } from "../types/Color";
import type { GameState } from "../types/GameState";
import { NUMBERS } from "../types/Number";
import { SHADINGS } from "../types/Shading";
import { shuffle } from "../utils";

export function toggleCard(card: Card, gameState: GameState): GameState {
  if (
    !gameState.selectedCards.includes(card) &&
    gameState.selectedCards.length == 3
  ) {
    return {
      stage: gameState.stage,
      message: { text: "You may only select up to 3 cards!", type: "error" },
      board: gameState.board,
      deck: gameState.deck,
      selectedCards: gameState.selectedCards,
    };
  } else {
    return {
      stage: gameState.stage,
      message: null,
      board: gameState.board,
      deck: gameState.deck,
      selectedCards: gameState.selectedCards.includes(card)
        ? gameState.selectedCards.filter((c) => c != card)
        : [...gameState.selectedCards, card],
    };
  }
}

function validateSet(cards: Card[]): {
  validity: boolean;
  reason: string[];
} {
  const failedChecks: string[] = [];

  if (new Set(cards.map((c) => c.shape)).size == 2) {
    failedChecks.push("Shape");
  }

  if (new Set(cards.map((c) => c.color)).size == 2) {
    failedChecks.push("Color");
  }

  if (new Set(cards.map((c) => c.shading)).size == 2) {
    failedChecks.push("Shading");
  }

  if (new Set(cards.map((c) => c.number)).size == 2) {
    failedChecks.push("Number");
  }

  return { validity: failedChecks.length == 0, reason: failedChecks };
}

export function confirmSet(gameState: GameState): GameState {
  if (gameState.selectedCards.length != 3) {
    return {
      stage: gameState.stage,
      message: {
        text: "You must have 3 cards selected to confirm if they are a set!",
        type: "error",
      },
      board: gameState.board,
      deck: gameState.deck,
      selectedCards: gameState.selectedCards,
    };
  }

  const validation = validateSet(gameState.selectedCards);

  if (!validation.validity) {
    return {
      stage: gameState.stage,
      message: {
        text:
          "Not a valid set! The following checks failed:" + validation.reason,
        type: "error",
      },
      board: gameState.board,
      deck: gameState.deck,
      selectedCards: gameState.selectedCards,
    };
  } else {
    return {
      stage: gameState.stage,
      message: null,
      board: gameState.board
        .filter((c) => !gameState.selectedCards.includes(c))
        .concat(gameState.deck.slice(0, 3)),
      deck: gameState.deck.slice(3),
      selectedCards: [],
    };
  }
}

export function shuffleBoard(gameState: GameState): GameState {
  return {
    stage: gameState.stage,
    message: null,
    board: shuffle(gameState.board),
    deck: gameState.deck,
    selectedCards: gameState.selectedCards,
  };
}

export function addCards(gameState: GameState): GameState {
  return {
    stage: gameState.stage,
    message: null,
    board: gameState.board.concat(gameState.deck.slice(0, 3)),
    deck: gameState.deck.slice(3),
    selectedCards: gameState.selectedCards,
  };
}
