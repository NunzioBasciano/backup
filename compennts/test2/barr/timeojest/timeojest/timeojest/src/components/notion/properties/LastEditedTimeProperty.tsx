import { formattCreateLastEditDate } from "@/function/formattCreateLastEditDate";
import { LastEditedTimePropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function LastEditedTimeProperty(props: LastEditedTimePropertyProps) {
  const { last_edited_time } = props;
  return formattCreateLastEditDate(last_edited_time);
}

export default LastEditedTimeProperty;
