import { PeoplePropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function PeopleProperty(props: PeoplePropertyProps) {
  const { people } = props;
  return people.map((item) => item.id);
}

export default PeopleProperty;
