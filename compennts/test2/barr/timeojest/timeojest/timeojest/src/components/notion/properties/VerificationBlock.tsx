import { VerificationPropertyProps } from "@/interfaces/notion/properties/NotionProperty";

function VerificationProperty(props: VerificationPropertyProps) {
  const { verification } = props;
  return verification.state;
}

export default VerificationProperty;
