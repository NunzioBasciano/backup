import { OptionProps } from "../database/OptionProps";
import { RichText } from "../RichText";

export type DataModel = {
  type: Record<string, string>;
};

export type NotionProperty<T extends string, V> = {
  id: string;
  name?: string;
  type: T;
} & V;

export type CheckboxPropertyProps = NotionProperty<
  "checkbox",
  { checkbox: boolean }
>;
export type CreatedTimePropertyProps = NotionProperty<
  "created_time",
  { created_time: string }
>;
export type DatePropertyProps = NotionProperty<
  "date",
  { date: { start?: string | null; end: string | null } }
>;
export type EmailPropertyProps = NotionProperty<
  "email",
  { email: string | null }
>;
/* export type TextPropertyProps = NotionProperty<"text", { text: RichText }>; */
export type LastEditedTimePropertyProps = NotionProperty<
  "last_edited_time",
  { last_edited_time: string }
>;
export type MultiSelectPropertyProps = NotionProperty<
  "multi_select",
  { multi_select: OptionProps[] }
>;
export type NumberPropertyProps = NotionProperty<"number", { number: number }>;
export type PeoplePropertyProps = NotionProperty<
  "people",
  { people: { id: string; object: string }[] }
>;
export type RichTextPropertyProps = NotionProperty<
  "rich_text",
  { rich_text: RichText[] }
>;
export type SelectPropertyProps = NotionProperty<
  "select",
  {
    select: {
      id: string;
      name: string;
      color: string;
    };
  }
>;

export type UrlPropertyProps = NotionProperty<"url", { url: string }>;

export type TitlePropertyProps = NotionProperty<"title", { title: RichText[] }>;

export type VerificationPropertyProps = NotionProperty<
  "verification",
  { verification: { state: string; date: string; verified_by: string } }
>;

export type NotionDataModel = {
  /*   config: Base; // Supponendo che esista un tipo `Base` */
  properties: Record<
    string,
    | UrlPropertyProps
    | TitlePropertyProps
    | VerificationPropertyProps
    | CheckboxPropertyProps
    | CreatedTimePropertyProps
    | DatePropertyProps
    | EmailPropertyProps
    | LastEditedTimePropertyProps
    | MultiSelectPropertyProps
    | NumberPropertyProps
    | PeoplePropertyProps
    | RichTextPropertyProps
    /*    | TextPropertyProps */
  >;
};
