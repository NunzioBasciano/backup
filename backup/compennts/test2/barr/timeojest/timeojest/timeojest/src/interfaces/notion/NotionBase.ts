import { NotionUser } from "./NotionUser";
import { NotionCover } from "./page/NotionCover";
import { NotionIcon } from "./page/NotionIcon";
import { NotionParent } from "./page/NotionParent";

export interface NotionBaseprops {
  object: string;
  id: string;
  created_time: string;
  created_by: NotionUser;
  last_edited_time: string;
  last_edited_by: NotionUser;
  cover: NotionCover | null;
  icon: NotionIcon;
  url: string;
  public_url: string | null;
  in_trash: boolean;
  parent: NotionParent;
  archived: boolean;
  request_id: string;
}
