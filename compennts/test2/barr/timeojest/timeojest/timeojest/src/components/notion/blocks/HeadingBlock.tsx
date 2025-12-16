import { HeadingBlockProps } from "@/interfaces/notion/blocks/heading";
import React from "react";

export function HeadingBlock(props: HeadingBlockProps) {
  const { heading_1 } = props;

  return (
    <div>
      {heading_1.rich_text.map((item, i) => (
        <h2>{item.plain_text}</h2>
      ))}
    </div>
  );
}
