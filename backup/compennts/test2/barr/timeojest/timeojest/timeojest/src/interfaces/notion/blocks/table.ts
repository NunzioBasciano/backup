import { RichText } from "../RichText";
import { baseBlockProps } from "./baseBlockProps";

export interface TableBlockProps extends baseBlockProps {
  table: {
    table_width: number;
    has_column_header: boolean;
    has_row_header: boolean;
  };
  table_row: {
    cells: RichText[][];
  };
}
