import React from "react";
import Heading from "./Heading";

interface SectionGenProps {
  children?: React.ReactNode;
  title: string;
}

function SectionGen(props: SectionGenProps) {
  const { children, title } = props;
  return (
    <section className="mt-12 bg-white p-[16px] pb-[40px] lg:p-[40px] rounded-2xl">
      <Heading type="h3" text={title} />
      <div> {children}</div>
    </section>
  );
}

export default SectionGen;
