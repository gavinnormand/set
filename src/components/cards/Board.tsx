import type { Card as CardType } from "../../types/Card";
import Card from "./Card";

interface BoardProps {
  cards: CardType[];
  selectedCards: CardType[];
  onCardClick: (card: CardType) => void;
}

export default function Board({
  cards,
  selectedCards,
  onCardClick,
}: BoardProps) {
  return (
    <div className="grid w-fit grid-cols-3 gap-3">
      {cards.map((card) => (
        <Card
          card={card}
          selected={selectedCards.includes(card)}
          onCardClick={onCardClick}
        />
      ))}
    </div>
  );
}
