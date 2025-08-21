import type{ LetterObject } from "../utils/Hooks/GameReducer";
import type { JSX } from "react";

 export default function Letter(props:LetterObject):JSX.Element {
  const colorValue = props.isFound === 0 ? "#fcba29" : props.isFound === 1 ? "green" : "red";
  return (
    <button onClick={() => props.func(props.id)} className="letter-button" style={{ backgroundColor: `${colorValue}`, color: "black" }}>
      {props.letter}
    </button>
  );
 }