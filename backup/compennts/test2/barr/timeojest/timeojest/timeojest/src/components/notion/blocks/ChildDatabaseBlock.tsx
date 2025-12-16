import { ChildDatabaseProps } from "@/interfaces/notion/blocks/childDatabase";
import Link from "next/link";
import React from "react";

function ChildDatabaseBlock(props: ChildDatabaseProps) {
  const { id, child_database } = props;

  return (
    <Link className="underline" href={`/notion/database/${id}`}>
      <h3 className="mb-[4px] font-normal text-[14px] leading-[18px] tracking-[0%] text-gray600 group-hover:underline">
        {child_database.title}
      </h3>
    </Link>
  );
}

export default ChildDatabaseBlock;
