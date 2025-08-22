

import type{ FC } from "react";

import type{ CurrentWordObject } from "../utils/Hooks/GameReducer";

const FoundLetter:FC<CurrentWordObject>=(props) =>{
  const value:string = props.showLetter ? props.letter : "\u00A0";
  return (
    <>
      <button className="found-letter-button" style={{ color: `${props.color}` }}>
        {value}
      </button>
    </>
  );
}
export default FoundLetter