import { languages } from "./data/languages";
import Language from "./components/Language";
import React, { type FC, type ReactElement } from "react";
import { gameReducer,INITIAL_STATE, type CurrentWordObject, type LetterObject } from "./utils/Hooks/GameReducer";
import FoundLetter from "./components/FoundLetter";
import Letter from "./components/Letter";
import Compare from "./utils/Compare";
import { useEffect } from "react";
import FinishGameText from "./components/FinishGameText";
import { getFarewellText } from "./data/utils";
import ReactConfetti from "react-confetti";

const GameBody:FC=()=> {
  const languageNumber:number=languages.length-1;
  const [reduceState, dispatch] = React.useReducer(gameReducer, INITIAL_STATE);

  const redlistLanguages:ReactElement[] = reduceState.languages.map((lang) => <Language key={lang.id} {...lang} />);
  const redselectedWord:ReactElement[] = reduceState.currentWord.map((current) => <FoundLetter key={current.id} {...current} />);
  const redlistLetters:ReactElement[] = reduceState.letters.map((letter) => <Letter key={letter.id} {...letter} func={() => SwitchButton(letter.id)} />);


function SwitchButton(id:string):void {
    if (reduceState.foundedState < languageNumber && !reduceState.foundedWord) {
      const clickedLetter:LetterObject|undefined = reduceState.letters.find((letter:LetterObject) => letter.id === id);
      if(!clickedLetter)return
      const comparedLetter:number = Compare(clickedLetter.letter, reduceState.currentWord);
      if (comparedLetter === 2)
        dispatch({
          type: "LETTER_MISS",
          id: id,
          clickedLetter: clickedLetter,
        });
      else if (comparedLetter === 1)
        dispatch({
          type: "LETTER_HIT",
          id: id,
          clickedLetter: clickedLetter,
        });
    }
  }

  useEffect(() => {
    if (reduceState.currentWord.every((current:CurrentWordObject) => current.showLetter)) {
      dispatch({ type: "FOUNDED_WORD" });
    }
  }, [reduceState.currentWord]);

  function restartGame():void {
    dispatch({ type: "RESET_GAME" });
  }

  function guessWord(word:boolean, state:number) {
    if (state === languageNumber) return <FinishGameText color="#ba2a2a" text="Game over!" message="You lose! Better start learning Assembly 😭" border="none" />;
    if (word) return <FinishGameText color="#10a95b" text="You win!" message="Well done! 🎉" border="none" />;
    if (state > -1 && state < languageNumber) return <FinishGameText color="#7a5ea7" text={getFarewellText(languages[state].name)} message="" border="2px dashed #323232" />;
    return <FinishGameText color="" text="" message="" border="" />;
  }

  return (
    <div className="game-body">
      {reduceState.foundedWord && reduceState.foundedState < languageNumber && <ReactConfetti recycle={false} numberOfPieces={2000} className="react-confetti" />}
      {guessWord(reduceState.foundedWord, reduceState.foundedState)}
      <div className="list-languages">{redlistLanguages}</div>
      <div className="list-letters-word">{redselectedWord}</div>
      <div className="list-letters">{redlistLetters}</div>
      {(reduceState.foundedState === languageNumber || reduceState.foundedWord) && (
        <button onClick={restartGame} className="new-game-button">
          New Game{" "}
        </button>
      )}
    </div>
  );
}
export default GameBody