import { TitlePropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function TitleProperty(props: TitlePropertyProps) {
  const { title } = props;
  return title?.map((item) => item.plain_text);
}

export default TitleProperty;
