import type { LanguageObject } from "../utils/Hooks/GameReducer";
import type{ FC} from "react";

const Language:FC<LanguageObject>=(props)=> {
  const canvas:HTMLCanvasElement = document.createElement("canvas");
  const ctx :CanvasRenderingContext2D|null= canvas.getContext("2d");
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
export default Language