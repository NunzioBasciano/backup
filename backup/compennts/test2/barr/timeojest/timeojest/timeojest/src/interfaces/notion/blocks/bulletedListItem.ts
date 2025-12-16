import { RichText } from "../RichText";
import { baseBlockProps } from "./baseBlockProps";

export interface bulletedListItemProps extends baseBlockProps {
  bulleted_list_item: {
    color: string;
    rich_text: RichText[];
  };
}
