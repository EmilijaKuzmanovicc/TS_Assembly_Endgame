import type { CurrentWordObject } from "./Hooks/GameReducer";
export default function Compare(letter: string, word: CurrentWordObject[]): number {
  const found = word.find((char) => {
    return char.letter === letter;
  });
  return found ? 1 : 2;
}
