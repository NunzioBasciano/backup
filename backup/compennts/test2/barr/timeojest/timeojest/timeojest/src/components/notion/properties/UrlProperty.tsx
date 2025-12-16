import { URL_PROPERTY } from "@/app/common/constant";
import { UrlPropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function UrlProperty(props: UrlPropertyProps) {
  const { url } = props;
  if (url !== null) {
    return (
      <a href={url} target="blank" className="hover:underline">
        {URL_PROPERTY.LINK}
      </a>
    );
  } else return null;
}

export default UrlProperty;
