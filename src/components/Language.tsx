import type { LanguageObject } from "../utils/Hooks/GameReducer";
import type{ JSX } from "react";

export default function Language(props:LanguageObject):JSX.Element {
  const canvas:HTMLCanvasElement = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  let textWidth:number=0;
  if (ctx) {
    ctx.font = "15px 'Hanken Grotesk', sans-serif";
    textWidth = ctx.measureText(props.name).width+2;
  }

  return (
    <div className="language-div">
      <button className="language-button" style={{ backgroundColor: `${props.backgroundColor}`, color: `${props.color}` }}>
        {props.name}
        {props.found ? (
          <div className="icon-head" style={{ width: `${textWidth}px` }}>
            💀
          </div>
        ) : null}
      </button>
    </div>
  );
}
