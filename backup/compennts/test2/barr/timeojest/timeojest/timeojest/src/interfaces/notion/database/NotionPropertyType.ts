/* TYPES LIST OF PROPERTIES */
export type NotionPropertyKey =
  | "title"
  | "rich_text"
  | "email"
  | "select"
  | "date"
  | "checkbox"
  | "number"
  | "people"
  | "multi_select"
  | "url"
  | "verification"
  | "created_time"
  | "last_edited_time";

export type NotionPropertyType =
  | { type: "title" }
  | { type: "rich_text" }
  | { type: "email" }
  | { type: "select" }
  | { type: "date" }
  | { type: "checkbox" }
  | { type: "number" }
  | { type: "people" }
  | { type: "multi_select" }
  | { type: "url" }
  | { type: "verification" }
  | { type: "created_time" }
  | { type: "last_edited_time" };

/* BASE STRUCTURE OF PROPERTIES IN NOTION */
export interface NotionPropertyBase {
  id: string;
  name: string;
  type: NotionPropertyKey;
}
