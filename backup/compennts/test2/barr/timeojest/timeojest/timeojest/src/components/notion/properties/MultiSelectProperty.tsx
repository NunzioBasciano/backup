import { MultiSelectPropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function MultiSelectProperty(props: MultiSelectPropertyProps) {
  const { multi_select } = props;
  return (
    <>
      {multi_select &&
        multi_select.map((item, i) => (
          <span
            /*  style={{
              color: item.color !== "default" ? item.color : "",
            }} */
            key={i}
          >
            {item.name}{" "}
          </span>
        ))}
    </>
  );
}

export default MultiSelectProperty;
