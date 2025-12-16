import * as Form from "@radix-ui/react-form";
export interface MatchControl {
  match:
    | "valueMissing"
    | "badInput"
    | "patternMismatch"
    | "rangeOverflow"
    | "rangeUnderflow"
    | "stepMismatch"
    | "tooLong"
    | "tooShort"
    | "typeMismatch"
    | "valid"
    | Form.CustomMatcher
    | undefined;
}

export const CONTROLS: Record<
  string,
  { match: MatchControl["match"]; message: string }
> = {
  REQUIRED: {
    match: "valueMissing",
    message: "campo obbligatorio",
  },
  TYPE: {
    match: "typeMismatch",
    message: "campo non valido",
  },
};

export const VALIDATE_EMAIL =
  /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
export const NO_CHAR_VALIDATE = /^[^<>]*$/;
