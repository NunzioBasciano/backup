import { baseBlockProps } from "./baseBlockProps";

export interface FileBlockProps extends baseBlockProps {
  file: {
    name: string;
    file: {
      url: string;
    };
  };
}
