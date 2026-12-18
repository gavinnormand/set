import { useId } from "react";
import { getColorHex, type Color } from "../../types/Color";
import type { Number } from "../../types/Number";
import type { Shading } from "../../types/Shading";

interface OvalProps {
  color: Color;
  shading: Shading;
  number: Number;
  height?: number;
}

export default function Oval({
  color,
  shading,
  number,
  height = 100,
}: OvalProps) {
  const id = useId();

  return (
    <div className="flex flex-row gap-3">
      {Array.from({ length: number }, (_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 195.49 405"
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
          <rect
            x="2.5"
            y="2.5"
            width="190.49"
            height="400"
            rx="95.24"
            ry="95.24"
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
