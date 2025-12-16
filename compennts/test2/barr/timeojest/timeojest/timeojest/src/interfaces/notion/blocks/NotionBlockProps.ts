import { NotionBlockType } from "./NotionBlockType";
import { NotionUser } from "../NotionUser";

export interface NotionBlockProps {
  object: "block";
  id: string;

  parent: {
    type: "page_id";
    page_id: string;
  };
  created_time: string;
  last_edited_time: string;
  created_by: NotionUser;
  last_edited_by: NotionUser;
  has_children: boolean;
  archived: boolean;
  in_trash: boolean;
  type: NotionBlockType;
}
