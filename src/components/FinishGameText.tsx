import type{ FunctionComponent } from "react";

type PropObject={
    color:string,
    border:string,
    message:string,
    text:string
}

const FinishGameText: FunctionComponent<PropObject>=(props) => {
  return (
    <div className="finish-game-div">
      <div className="message" style={{ backgroundColor: `${props.color}`, border: `${props.border}` }}>
        <div className="finish-text">{props.text}</div>
        {props.message !== "" ? <div className="finish-message">{props.message}</div> : null}
      </div>
    </div>
  );
}

export default FinishGameText