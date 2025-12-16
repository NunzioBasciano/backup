import { RichText } from "@/interfaces/notion/RichText";

function TextBlock(props: RichText) {
  return props.plain_text;
}

export default TextBlock;
