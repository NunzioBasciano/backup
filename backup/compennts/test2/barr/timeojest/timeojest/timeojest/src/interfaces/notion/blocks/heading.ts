import { RichText } from "../RichText";
import { baseBlockProps } from "./baseBlockProps";

export interface HeadingBlockProps extends baseBlockProps {
  heading_1: {
    color: string;
    is_toggleable: boolean;
    rich_text: RichText[];
  };
}
