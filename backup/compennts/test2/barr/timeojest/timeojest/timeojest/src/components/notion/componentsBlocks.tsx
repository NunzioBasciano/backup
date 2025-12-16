import BulletedListItemBlock from "./blocks/BulletedListItemBlock";
import CheckboxBlcok from "./properties/CheckboxProperty";
import ChildDatabaseBlock from "./blocks/ChildDatabaseBlock";
import ChildPageBlock from "./blocks/ChildPageBlock";
import ColumnBlock from "./blocks/ColumnBlock";
import ColumnListBlock from "./blocks/ColumnListBlock";
import CreatedTimeBlock from "./properties/CreatedTimeProperty";
import DateBlock from "./properties/DateProperty";
import { DividerBlock } from "./blocks/DividerBlock";
import EmailBlock from "./properties/EmailProperty";
import { FileBlock } from "./blocks/FileBlock";
import { HeadingBlock } from "./blocks/HeadingBlock";
import LastEditedTimeBlock from "./properties/LastEditedTimeProperty";
import MultiSelectBlock from "./properties/MultiSelectProperty";
import NumberBlock from "./properties/NumberProperty";
import Paragraph from "./blocks/ParagraphBlock";
import PeopleBlock from "./properties/PeopleProperty";
import RichTextBlock from "./properties/RichTextProperty";
import SelectBlock from "./properties/SelectProperty";
import TableBlock from "./blocks/TableBlock";
import TitleBlock from "./properties/TitleProperty";
import UrlBlock from "./properties/UrlProperty";
import VerificationBlock from "./properties/VerificationBlock";
import TextBlock from "./properties/TextBlock";

export const componentBlocks: any = {
  divider: DividerBlock,
  paragraph: Paragraph,
  table: TableBlock,
  child_page: ChildPageBlock,
  child_database: ChildDatabaseBlock,
  bulleted_list_item: BulletedListItemBlock,
  column_list: ColumnListBlock,
  file: FileBlock,
  heading_1: HeadingBlock,
  column: ColumnBlock,
  date: DateBlock,
  select: SelectBlock,
  title: TitleBlock,
  number: NumberBlock,
  people: PeopleBlock,
  rich_text: RichTextBlock,
  email: EmailBlock,
  checkbox: CheckboxBlcok,
  created_time: CreatedTimeBlock,
  last_edited_time: LastEditedTimeBlock,
  verification: VerificationBlock,
  multi_select: MultiSelectBlock,
  url: UrlBlock,
  text: TextBlock,
};
