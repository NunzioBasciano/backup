import { baseBlockProps } from "./baseBlockProps";

export interface ChildDatabaseProps extends baseBlockProps {
  child_database: {
    title: string;
  };
}
