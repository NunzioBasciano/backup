import { RichTextPropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function RichTextProperty(props: RichTextPropertyProps) {
  const { rich_text } = props;
  return rich_text.map((item) => item.plain_text);
}

export default RichTextProperty;
