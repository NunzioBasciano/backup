import { fetchChildren } from "@/action/notion/fetchChildren";
import { ColumnBlockProps } from "@/interfaces/notion/blocks/ColumnBlockProps";
import { NotionBlockProps } from "@/interfaces/notion/blocks/NotionBlockProps";
import React from "react";
import NotionRenderer from "../NotionRender";

async function ColumnBlock(props: ColumnBlockProps) {
  const { id } = props;
  const columns: NotionBlockProps[] = await fetchChildren(id);

  return (
    <div className="mb-[20px]">
      {columns.map((column) => (
        <div key={column.id} className="">
          <NotionRenderer blocks={[column]} />
        </div>
      ))}
    </div>
  );
}
export default ColumnBlock;
