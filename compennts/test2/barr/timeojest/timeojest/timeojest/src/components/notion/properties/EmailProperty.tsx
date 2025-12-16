import { EMAIL_PROPERTY } from "@/app/common/constant";
import { EmailPropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function EmailProperty(props: EmailPropertyProps) {
  const { email } = props;
  if (email && email?.length > 0) {
    return (
      <a href={`mailto:${email}`} className="hover:underline">
        {EMAIL_PROPERTY.MAIL}
      </a>
    );
  } else return null;
}

export default EmailProperty;
