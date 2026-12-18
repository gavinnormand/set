import type { Color } from "../../types/Color";
import type { Number } from "../../types/Number";
import type { Shading } from "../../types/Shading";

interface CardProps {
  color: Color;
  shading: Shading;
  number: Number;
  height?: number;
}

export default function Card({ color, shading, number }: CardProps) {
  return (
    <div>
      <div></div>
    </div>
  );
}
