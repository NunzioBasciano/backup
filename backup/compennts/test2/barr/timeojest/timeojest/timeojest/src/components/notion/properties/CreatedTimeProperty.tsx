import { formattCreateLastEditDate } from "@/function/formattCreateLastEditDate";
import { CreatedTimePropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function CreatedTimeProperty(props: CreatedTimePropertyProps) {
  const { created_time } = props;

  return formattCreateLastEditDate(created_time);
}

export default CreatedTimeProperty;
