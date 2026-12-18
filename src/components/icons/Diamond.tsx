import { useId } from "react";
import { getColorHex, type Color } from "../../types/Color";
import type { Number } from "../../types/Number";
import type { Shading } from "../../types/Shading";

interface DiamondProps {
  color: Color;
  shading: Shading;
  number: Number;
  height?: number;
}

export default function Diamond({
  color,
  shading,
  number,
  height = 100,
}: DiamondProps) {
  const id = useId();

  return (
    <div className="flex flex-row gap-3">
      {Array.from({ length: number }, (_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="4.65 39.18 216.88 410.7"
          height={height}
        >
          <defs>
            <pattern
              id={`${id}-${i}`}
              patternUnits="userSpaceOnUse"
              width="195.49"
              height="24"
            >
              <line
                x1="0"
                y1="12"
                x2="195.49"
                y2="12"
                stroke={getColorHex(color)}
                strokeWidth="5"
              />
            </pattern>
          </defs>
          <polygon
            points="7.48 244.53 113.09 444.53 218.7 244.53 113.09 44.53 7.48 244.53"
            fill={
              shading === "SOLID"
                ? getColorHex(color)
                : shading === "SHADED"
                  ? `url(#${id}-${i})`
                  : "none"
            }
            stroke={getColorHex(color)}
            strokeMiterlimit="10"
            strokeWidth="5"
          />
        </svg>
      ))}
    </div>
  );
}
