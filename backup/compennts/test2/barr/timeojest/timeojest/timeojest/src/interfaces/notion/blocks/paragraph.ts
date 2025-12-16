import { RichText } from "../RichText";

export interface ParagraphProps {
  id: string;
  paragraph: {
    color: string;
    rich_text: RichText[];
  };
  isHome?: boolean;
}
