import React, { ReactNode } from "react";

interface ContentProps {
  children: ReactNode;
}

function Content(props: ContentProps) {
  const { children } = props;
  return <main className="p-[20px]">{children}</main>;
}

export default Content;
