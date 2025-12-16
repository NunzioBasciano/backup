import React from "react";

interface TagSectionProps {
  tagsArray: string[];
}

function TagSection(props: TagSectionProps) {
  const { tagsArray } = props;
  return (
    <section className="flex justify-end gap-[8px]">
      {tagsArray.map((tag, i) => (
        <span
          key={i}
          className="bg-brand-accent rounded-[4px] px-[8px] py-[4px] text-brand-navy text-[10px] leading-[18px] font-normalxw"
        >
          {tag}
        </span>
      ))}
    </section>
  );
}

export default TagSection;
