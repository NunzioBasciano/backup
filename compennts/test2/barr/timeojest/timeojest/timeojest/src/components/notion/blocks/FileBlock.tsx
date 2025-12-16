import { FileBlockProps } from "@/interfaces/notion/blocks/file";
import React from "react";

export function FileBlock(props: FileBlockProps) {
  const { file } = props;
  return (
    <div className="">
      <a href={file.file.url}>{file.name}</a>
    </div>
  );
}
