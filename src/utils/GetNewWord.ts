import { words } from "../data/words";
import GetRandomNumer from "./GetRandomNumber";
import type { CurrentWordObject } from "./Hooks/GameReducer";

export default function GetNewWord(): CurrentWordObject[] {
  return words[GetRandomNumer(words.length)].split("").map((char: string, index: number) => ({ id: index, letter: char.toUpperCase(), showLetter: false, color: "#f9f4da" }));
}
