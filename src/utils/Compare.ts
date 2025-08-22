import type { CurrentWordObject } from "./Hooks/GameReducer";
export default function Compare(letter: string, word: CurrentWordObject[]): number {
  const found: CurrentWordObject | undefined = word.find((char) => {
    return char.letter === letter;
  });
  return found ? 1 : 2;
}
