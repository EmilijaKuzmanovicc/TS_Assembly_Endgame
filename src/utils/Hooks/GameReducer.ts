import { languages } from "../../data/languages";
import { letters } from "../../data/letter";
import Compare from "../Compare";
import GetNewWord from "../GetNewWord";
import { nanoid } from "nanoid";

export type LanguageObject = {
  id: number;
  name: string;
  backgroundColor: string;
  color: string;
  found?: boolean;
};

export type CurrentWordObject = {
  id: number;
  letter: string;
  showLetter: boolean;
  color: string;
};
export type LetterObject = {
  id: string;
  letter: string;
  isOn: boolean;
  isFound: number;
  func: (arg: string) => void;
};

type init_state = {
  foundedState: number;
  foundedWord: boolean;
  languages: LanguageObject[];
  currentWord: CurrentWordObject[];
  letters: LetterObject[];
};

// type ActionObject = { type: "FOUNDED_WORD" } | { type: "RESET_GAME" } | { type: "LETTER_HIT"; id: string; clickedLetter: LetterObject } | { type: "LETTER_MISS"; id: string; clickedLetter: LetterObject };

interface ActionObject {
  type: "FOUNDED_WORD" | "RESET_GAME" | "LETTER_HIT" | "LETTER_MISS";
  id?: string;
  clickedLetter?: LetterObject;
}

export const INITIAL_STATE: init_state = {
  foundedState: -1,
  foundedWord: false,
  languages: languages.map((lang: LanguageObject) => ({ ...lang, found: false })),
  currentWord: GetNewWord(),
  letters: letters.map((letter) => ({ id: nanoid(), letter, isOn: false, isFound: 0, func: () => {} })),
};

const getNewLetters = (state: init_state, id: string): LetterObject[] =>
  state.letters.map((letter) => {
    const comparedValue: number = Compare(letter.letter, state.currentWord);
    if (letter.id !== id) return letter;
    return {
      ...letter,
      isOn: !letter.isOn,
      isFound: letter.isFound !== comparedValue ? comparedValue ?? 0 : letter.isFound,
    };
  });
console.log(INITIAL_STATE);
export const gameReducer = (state: init_state, action: ActionObject) => {
  switch (action.type) {
    case "FOUNDED_WORD":
      return {
        ...state,
        foundedWord: true,
      };
    case "LETTER_HIT": {
      const newLetters: LetterObject[] = getNewLetters(state, action.id || "");
      console.log(state.foundedWord);
      const newCurrentWord: CurrentWordObject[] = state.currentWord.map((current) => {
        if (action.clickedLetter?.letter === current.letter) return { ...current, showLetter: true };
        return current;
      });
      return { ...state, letters: newLetters, currentWord: newCurrentWord };
    }
    case "LETTER_MISS": {
      const newLettersList: LetterObject[] = getNewLetters(state, action.id || "");
      const newLanguagesList: LanguageObject[] = state.languages.map((language) => {
        if (language.id === state.foundedState + 1) return { ...language, found: true };
        return language;
      });

      const newCurrentWord: CurrentWordObject[] = state.currentWord.map((current: CurrentWordObject): CurrentWordObject => {
        if (state.foundedState + 1 === languages.length - 1) {
          if (!current.showLetter) return { ...current, showLetter: true, color: "#ff0000" };
        }
        return current;
      });
      return { ...state, letters: newLettersList, languages: newLanguagesList, foundedState: state.foundedState + 1, currentWord: newCurrentWord };
    }
    case "RESET_GAME":
      return INITIAL_STATE;

    default:
      return state;
  }
};
