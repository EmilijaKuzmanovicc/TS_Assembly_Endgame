

import type{ JSX } from "react";

import type{ CurrentWordObject } from "../utils/Hooks/GameReducer";

export default function FoundLetter(props:CurrentWordObject) :JSX.Element{
  const value = props.showLetter ? props.letter : "\u00A0";
  return (
    <>
      <button className="found-letter-button" style={{ color: `${props.color}` }}>
        {value}
      </button>
    </>
  );
}
