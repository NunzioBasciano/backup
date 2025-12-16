"use client";
import { ChildPageProps } from "@/interfaces/notion/blocks/childPage";
import Link from "next/link";
import React from "react";

function ChildPageBlock(props: ChildPageProps) {
  const { id, child_page } = props;

  return (
    <Link className="underline" href={`/notion/page/${id}`}>
      <h3 className="mb-[4px] font-normal text-[14px] leading-[18px] tracking-[0%] text-gray600 group-hover:underline">
        {child_page.title}
      </h3>
    </Link>
  );
}

export default ChildPageBlock;
