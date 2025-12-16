import { fetchChildren } from "@/action/notion/fetchChildren";
import React from "react";
import NotionRenderer from "../NotionRender";
import { NotionBlockProps } from "@/interfaces/notion/blocks/NotionBlockProps";
import { ColumnListprops } from "@/interfaces/notion/blocks/ColumnListProps";

export async function ColumnListBlock(props: ColumnListprops) {
  const { id } = props;
  const columns: NotionBlockProps[] = await fetchChildren(id);
  return (
    <div className="">
      {columns.map((column) => (
        <div key={column.id} className="">
          <NotionRenderer blocks={[column]} />
        </div>
      ))}
    </div>
  );
}

export default ColumnListBlock;
