import { bulletedListItemProps } from "@/interfaces/notion/blocks/bulletedListItem";
import { RichText } from "@/interfaces/notion/RichText";
import React from "react";

function BulletedListItemBlock(props: bulletedListItemProps) {
  const { bulleted_list_item } = props;

  return (
    <ul className="list-disc list-inside mb-[10px]">
      {bulleted_list_item?.rich_text?.length > 0 &&
        bulleted_list_item.rich_text.map((text: RichText, i: number) => {
          return (
            <span
              style={{
                color:
                  text.annotations.color !== "default"
                    ? text.annotations.color
                    : "",

                fontWeight: text.annotations.bold ? "bold" : "",
                fontStyle: text.annotations.italic ? "italic" : "",
                textDecoration: text.annotations.underline ? "underline" : "",
              }}
              key={i}
              className="font-medium "
            >
              - {text.plain_text}
            </span>
          );
        })}
    </ul>
  );
}

export default BulletedListItemBlock;
