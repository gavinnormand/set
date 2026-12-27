import { useState } from "react";
import { generatePreGameState, type GameState } from "./types/GameState";
import Board from "./components/cards/Board";
import {
  addCards,
  checkBoardHasValidSet,
  confirmSet,
  shuffleBoard,
  moveToPlayerSelect,
  toggleCard,
  moveToSetting,
  moveToSearching,
} from "./game/Engine";

function Game() {
  const [gameState, setGameState] = useState<GameState>(() =>
    generatePreGameState(),
  );

  const [currentPlayer, setCurrentPlayer] = useState<number>(1);

  const [playerSelectModalOpen, setPlayerSelectModalOpen] =
    useState<boolean>(false);

  console.log(gameState.score);
  console.log(currentPlayer);

  switch (gameState.stage) {
    case "PRE_GAME":
      return (
        <button
          className="cursor-pointer rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors hover:bg-zinc-900"
          onClick={() => setGameState((prev) => moveToPlayerSelect(prev))}
        >
          Start Game
        </button>
      );
    case "PLAYER_SELECT":
      return (
        <div className="flex flex-col items-center gap-4">
          <p className="text-2xl font-semibold">Select how many players:</p>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((number) => (
              <button
                className="cursor-pointer rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors hover:bg-zinc-900"
                onClick={() =>
                  setGameState((prev) => moveToSearching(number, prev))
                }
              >
                {number} {number == 1 ? "person" : "people"}
              </button>
            ))}
          </div>
        </div>
      );
    case "SEARCHING":
    case "SETTING":
      return (
        <div className="flex flex-col items-center gap-4">
          {playerSelectModalOpen && (
            <div
              onClick={() => setPlayerSelectModalOpen(false)}
              className="fixed inset-0 flex items-center justify-center bg-black/50"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col items-center gap-4 rounded-lg bg-white p-5"
              >
                <p>Which player is this set for?</p>
                <div className="flex columns-2 flex-row flex-wrap gap-4">
                  {Array.from(
                    { length: gameState.players },
                    (_, i) => i + 1,
                  ).map((number) => (
                    <button
                      className="cursor-pointer rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors hover:bg-zinc-900"
                      onClick={() => {
                        setCurrentPlayer(number);
                        setGameState((prev) => moveToSetting(prev));
                        setPlayerSelectModalOpen(false);
                      }}
                    >
                      Player {number}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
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
              setGameState((prev) =>
                gameState.stage == "SETTING" ? toggleCard(card, prev) : prev,
              )
            }
          />
          <div className="flex flex-row gap-2">
            <button
              className="cursor-pointer rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors hover:bg-zinc-900"
              onClick={() => setGameState((prev) => shuffleBoard(prev))}
            >
              Shuffle Board
            </button>
            {gameState.stage === "SEARCHING" ? (
              <button
                className="rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors not-disabled:cursor-pointer hover:bg-zinc-900 disabled:bg-zinc-400"
                onClick={() =>
                  gameState.players == 1
                    ? setGameState((prev) => moveToSetting(prev))
                    : setPlayerSelectModalOpen(true)
                }
              >
                SET!
              </button>
            ) : (
              <button
                className="rounded-lg bg-zinc-700 px-4 py-2 text-white transition-colors not-disabled:cursor-pointer hover:bg-zinc-900 disabled:bg-zinc-400"
                disabled={gameState.selectedCards.length != 3}
                onClick={() =>
                  setGameState((prev) => confirmSet(currentPlayer, prev))
                }
              >
                Confirm Set
              </button>
            )}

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
      return (
        <div className="flex flex-col items-center gap-4">
          <p>Game Over!</p>
          <p>Results:</p>
          {[...gameState.score.entries()]
            .sort((a, b) => b[1] - a[1])
            .map(([key]) => key)
            .map((player, index) => (
              <div key={player} className="flex flex-row gap-2">
                <p>{index + 1}.</p>
                <p>
                  Player {player}: {gameState.score.get(player)} points
                </p>
              </div>
            ))}
        </div>
      );
  }
}

export default Game;
