import { dateString } from "@/function/dateString";
import { DatePropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function DateProperty(props: DatePropertyProps) {
  const { date } = props;

  return date?.start ? dateString(date.start) : "-";
}

export default DateProperty;
