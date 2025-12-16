/* TIPIZZAZIONI DELLA CHIAMATA NotionPage */

import { NotionBaseprops } from "../NotionBase";
import { NotionPageProperties } from "./NotionPageProperties";

export interface NotionPage extends NotionBaseprops {
  properties: NotionPageProperties;
}
