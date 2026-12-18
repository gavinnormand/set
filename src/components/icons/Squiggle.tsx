import { useId } from "react";
import { getColorHex, type Color } from "../../types/Color";
import type { Number } from "../../types/Number";
import type { Shading } from "../../types/Shading";

interface SquiggleProps {
  color: Color;
  shading: Shading;
  number: Number;
  height?: number;
}

export default function Squiggle({
  color,
  shading,
  number,
  height = 100,
}: SquiggleProps) {
  const id = useId();

  return (
    <div className="flex flex-row gap-3">
      {Array.from({ length: number }, (_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="10.36 42.03 205.46 405"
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
          <path
            d="M15.72,75.54c22.24-38.23,108.17-44.35,154.96,0,25.64,24.31,30.08,57.78,31.53,69.94,7.68,64.56-34.05,80.5-34.27,139.18-.44,113.97,48.19,82.65,45.25,125.48-2.32,33.79-51.02,34.92-61.71,34.28-74.5-4.43-117.43-60.62-121.36-137.13-2.56-49.79,25.01-72.55,24.68-113.13C54.27,126.54-.02,102.61,15.72,75.54Z"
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
