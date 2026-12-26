import type { Card } from "../../types/Card";
import Diamond from "../icons/Diamond";
import Oval from "../icons/Oval";
import Squiggle from "../icons/Squiggle";

interface CardProps {
  card: Card;
  selected: boolean;
  onCardClick: (card: Card) => void;
}

export default function Card({ card, selected, onCardClick }: CardProps) {
  return (
    <div
      className={`flex aspect-14/9 w-48 cursor-pointer items-center justify-center rounded-lg border-3 p-2 transition-colors ${!selected ? "border-black" : "border-green-500"}`}
      onClick={() => onCardClick(card)}
    >
      {card.shape === "OVAL" ? (
        <Oval color={card.color} shading={card.shading} number={card.number} />
      ) : card.shape === "DIAMOND" ? (
        <Diamond
          color={card.color}
          shading={card.shading}
          number={card.number}
        />
      ) : (
        <Squiggle
          color={card.color}
          shading={card.shading}
          number={card.number}
        />
      )}
    </div>
  );
}
