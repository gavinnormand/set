import { useState } from "react";
import { generateBeginningGameState, type GameState } from "./types/GameState";
import Board from "./components/cards/Board";
import {
  addCards,
  checkBoardHasValidSet,
  confirmSet,
  shuffleBoard,
  startGame,
  toggleCard,
} from "./game/Engine";

function Game() {
  const [gameState, setGameState] = useState<GameState>(() =>
    generateBeginningGameState(),
  );

  switch (gameState.stage) {
    case "PRE_GAME":
      return (
        <button
          className="rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors not-disabled:cursor-pointer hover:bg-zinc-900 disabled:bg-zinc-400"
          onClick={() => setGameState((prev) => startGame(prev))}
        >
          Start Game
        </button>
      );
    case "GAME":
      return (
        <div className="flex flex-col items-center gap-4">
          {gameState.message && (
            <p
              className={`${gameState.message?.type == "neutral" ? "text-black" : gameState.message?.type == "success" ? "text-green-500" : "text-red-500"}`}
            >
              {gameState.message.text}
            </p>
          )}
          <Board
            cards={gameState.board}
            selectedCards={gameState.selectedCards}
            onCardClick={(card) =>
              setGameState((prev) => toggleCard(card, prev))
            }
          />
          <div className="flex flex-row gap-2">
            <button
              className="cursor-pointer rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors hover:bg-zinc-900"
              onClick={() => setGameState((prev) => shuffleBoard(prev))}
            >
              Shuffle Board
            </button>
            <button
              className="rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors not-disabled:cursor-pointer hover:bg-zinc-900 disabled:bg-zinc-400"
              disabled={gameState.selectedCards.length != 3}
              onClick={() => setGameState((prev) => confirmSet(prev))}
            >
              Confirm Set
            </button>
            <button
              className="rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors not-disabled:cursor-pointer hover:bg-zinc-900 disabled:bg-zinc-400"
              disabled={
                gameState.board.length == 15 || gameState.deck.length == 0
              }
              onClick={() => setGameState((prev) => addCards(prev))}
            >
              Add Cards
            </button>
            <button
              className="rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors not-disabled:cursor-pointer hover:bg-zinc-900 disabled:bg-zinc-400"
              onClick={() =>
                setGameState((prev) => checkBoardHasValidSet(prev))
              }
            >
              Check Board
            </button>
          </div>
        </div>
      );
    case "POST_GAME":
      return null;
  }
}

export default Game;
