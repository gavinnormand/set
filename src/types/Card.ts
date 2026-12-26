import { SHAPES, type Shape } from "./Shape";
import { COLORS, type Color } from "./Color";
import { SHADINGS, type Shading } from "./Shading";
import { NUMBERS, type Number } from "./Number";
import { shuffle } from "../utils";

export type Card = {
  shape: Shape;
  color: Color;
  shading: Shading;
  number: Number;
};

export type Cards = {
  board: Card[];
  deck: Card[];
};

function generateCards(): Card[] {
  const cards: Card[] = [];

  SHAPES.map((shape) => {
    COLORS.map((color) => {
      NUMBERS.map((number) => {
        SHADINGS.map((shading) => {
          cards.push({
            shape: shape,
            color: color,
            number: number,
            shading: shading,
          });
        });
      });
    });
  });

  return cards;
}

export function generateShuffledCards(): Cards {
  const cards = shuffle(generateCards());

  return { board: cards.slice(0, 12), deck: cards.slice(12) };
}
