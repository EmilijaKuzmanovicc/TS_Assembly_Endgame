import type{ LetterObject } from "../utils/Hooks/GameReducer";
import type { FC } from "react";
type Color = "#fcba29" | "green" | "red";
  const Letter :FC<LetterObject>=(props:LetterObject)=> {
  const colorValue:Color = props.isFound === 0 ? "#fcba29" : props.isFound === 1 ? "green" : "red";
  return (
    <button onClick={() => props.func(props.id)} className="letter-button" style={{ backgroundColor: `${colorValue}`, color: "black" }}>
      {props.letter}
    </button>
  );
 }
 export default Letter