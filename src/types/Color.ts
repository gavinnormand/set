export type Color = "RED" | "GREEN" | "PURPLE";

export const COLORS: Color[] = ["RED", "GREEN", "PURPLE"];

export function getColorHex(color: Color): string {
  if (color == "RED") {
    return "#ee3943";
  } else if (color == "GREEN") {
    return "#20b25a";
  } else {
    return "#604e9a";
  }
}
