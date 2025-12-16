import { Metadata } from "next";
import React from "react";

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({
  params: { id },
}: PageProps): Promise<Metadata> {
  /* const data = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`); */

  
  return {
    title: "Dynamic Page",
    description: "This is a dynamic page",
  };
}

function pageDynamic() {
  return <div></div>;
}

export default pageDynamic;
