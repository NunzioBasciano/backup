import React from "react";
import TagSection from "./TagSection";
import { CalendarOutlined } from "@ant-design/icons";
import CloudinaryImage from "@/components/Image";
interface CardProps {
  tags: string[];
  title: string;
  date: string;
  publicId: string;
  altText: string;
  paragraph1: string;
  paragraph2: string;
}

function Card(props: CardProps) {
  const { tags, title, date, publicId, altText, paragraph1, paragraph2 } =
    props;
  return (
    <article className="bg-brand-navy text-brand-white p-[16px] rounded-[16px] flex flex-col gap-[12px]">
      <TagSection tagsArray={tags} />
      <h3 className="text-[32px] font-medium leading-[41.6px] text-brand-gray">
        {title}
      </h3>
      <section className="flex gap-[4px] items-center text-[12px] text-brand-gray">
        <CalendarOutlined />
        <span>{date}</span>
      </section>
      <p className="text-[14px] leading-[25px] font-normal">{paragraph1}</p>
      <p className="text-[14px] leading-[25px] font-normal">{paragraph2}</p>
      <div className="w-full ">
        <CloudinaryImage publicId={publicId} alt={altText} />
        {/*       <Image
          src={`https://res.cloudinary.com/<cloud-name>/image/upload/${publicId}.jpg`}
          alt={altText}
          width={800}
          height={600}
        /> */}
        {/*      <Image
          src={publicId}
          width={24}
          height={24}
          alt="brand logo"
          className="bg-white rounded-full z-10"
        /> */}
      </div>
    </article>
  );
}

export default Card;
