import { NumberPropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function NumberProperty(props: NumberPropertyProps) {
  const { number } = props;
  return number ?? 0;
}

export default NumberProperty;
