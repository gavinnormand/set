import type { Card } from "../types/Card";
import type { GameState } from "../types/GameState";
import { shuffle } from "../utils";

export function moveToPlayerSelect(gameState: GameState): GameState {
  return {
    stage: "PLAYER_SELECT",
    message: null,
    board: gameState.board,
    deck: gameState.deck,
    selectedCards: gameState.selectedCards,
    score: gameState.score,
    players: gameState.players,
  };
}

export function moveToSearching(
  players: number,
  gameState: GameState,
): GameState {
  const playerMap = new Map<number, number>();
  for (let i = 0; i < players; i++) {
    playerMap.set(i + 1, 0);
  }
  console.log("test");

  return {
    stage: "SEARCHING",
    message: null,
    board: gameState.board,
    deck: gameState.deck,
    selectedCards: gameState.selectedCards,
    score: playerMap,
    players: players,
  };
}

export function moveToSetting(gameState: GameState): GameState {
  return {
    stage: "SETTING",
    message: null,
    board: gameState.board,
    deck: gameState.deck,
    selectedCards: gameState.selectedCards,
    score: gameState.score,
    players: gameState.players,
  };
}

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
      score: gameState.score,
      players: gameState.players,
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
      score: gameState.score,
      players: gameState.players,
    };
  }
}

function isValidSet(cards: Card[]): {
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

function updateScore(
  score: Map<number, number>,
  player: number,
  delta: number,
) {
  const next = new Map(score);
  next.set(player, (next.get(player) ?? 0) + delta);
  return next;
}

export function confirmSet(player: number, gameState: GameState): GameState {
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
      score: gameState.score,
      players: gameState.players,
    };
  }

  const validation = isValidSet(gameState.selectedCards);

  if (!validation.validity) {
    return {
      stage: "SEARCHING",
      message: {
        text:
          "Not a valid set! The following checks failed:" + validation.reason,
        type: "error",
      },
      board: gameState.board,
      deck: gameState.deck,
      selectedCards: [],
      score: updateScore(gameState.score, player, -1),
      players: gameState.players,
    };
  } else if (gameState.board.length == 15) {
    return {
      stage: "SEARCHING",
      message: null,
      board: gameState.board.filter(
        (c) => !gameState.selectedCards.includes(c),
      ),
      deck: gameState.deck,
      selectedCards: [],
      score: updateScore(gameState.score, player, 1),
      players: gameState.players,
    };
  } else {
    return {
      stage: "SEARCHING",
      message: null,
      board: gameState.board
        .filter((c) => !gameState.selectedCards.includes(c))
        .concat(gameState.deck.slice(0, 3)),
      deck: gameState.deck.slice(3),
      selectedCards: [],
      score: updateScore(gameState.score, player, 1),
      players: gameState.players,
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
    score: gameState.score,
    players: gameState.players,
  };
}

export function addCards(gameState: GameState): GameState {
  return {
    stage: gameState.stage,
    message: null,
    board: gameState.board.concat(gameState.deck.slice(0, 3)),
    deck: gameState.deck.slice(3),
    selectedCards: gameState.selectedCards,
    score: gameState.score,
    players: gameState.players,
  };
}

function hasValidSet(cards: Card[]): boolean {
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      for (let k = j + 1; k < cards.length; k++) {
        if (isValidSet([cards[i], cards[j], cards[k]]).validity) {
          return true;
        }
      }
    }
  }
  return false;
}

export function checkBoardHasValidSet(gameState: GameState): GameState {
  const boardHasValidSet = hasValidSet(gameState.board);

  if (gameState.deck.length == 0 && !boardHasValidSet) {
    return {
      stage: "POST_GAME",
      message: null,
      board: gameState.board,
      deck: gameState.deck,
      selectedCards: gameState.selectedCards,
      score: gameState.score,
      players: gameState.players,
    };
  } else {
    return {
      stage: gameState.stage,
      message: {
        text: hasValidSet(gameState.board)
          ? "There is a valid set on this board"
          : "There are no valid sets on this board",
        type: "neutral",
      },
      board: gameState.board,
      deck: gameState.deck,
      selectedCards: gameState.selectedCards,
      score: gameState.score,
      players: gameState.players,
    };
  }
}
