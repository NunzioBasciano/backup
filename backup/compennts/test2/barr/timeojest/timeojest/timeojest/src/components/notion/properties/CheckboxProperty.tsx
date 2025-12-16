import { CheckboxPropertyProps } from "@/interfaces/notion/properties/NotionProperty";
import { Checkbox } from "antd";

function CheckboxProperty(props: CheckboxPropertyProps) {
  const { checkbox } = props;
  return <Checkbox checked={checkbox ?? false}></Checkbox>;
}

export default CheckboxProperty;
