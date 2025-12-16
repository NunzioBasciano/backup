import { NotionBaseprops } from "../NotionBase";
import { NotionProperty } from "../properties/NotionProperty";
import { RichText } from "../RichText";
import { NotionPropertyType } from "./NotionPropertyType";

/* TYPE FOR STRUCTURE OF DATABASE */
export interface NotionDatabaseProps extends NotionBaseprops {
  title: RichText[];
  description: RichText[];
  properties: Record<string, NotionProperty<string, string>>;
  is_inline: boolean;
}

/* SINGLE ROW OF DATABASE */
export interface NotionDatabaseItem {
  id: string;
  properties: Record<string, NotionPropertyType>;
}
