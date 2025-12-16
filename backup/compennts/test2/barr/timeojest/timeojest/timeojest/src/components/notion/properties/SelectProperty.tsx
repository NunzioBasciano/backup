import { SelectPropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function SelectProperty(props: SelectPropertyProps) {
  const { select } = props;
  return (
    <span
      className={`px-2 py-1 rounded ${
        select.name === "Attivo"
          ? "bg-green-400 text-green-800"
          : "bg-gray400 text-white"
      }`}
    >
      {select.name}
    </span>
  );
}

export default SelectProperty;
