import { baseBlockProps } from "./baseBlockProps";

export interface ChildPageProps extends baseBlockProps {
  child_page: {
    title: string;
  };
}
