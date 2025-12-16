"use client";
import { useEffect } from "react";
import { useAppContext } from "@/context";

export function PageTitleUpdater({ title }: { title: string }) {
  const { setTitle } = useAppContext();

  useEffect(() => {
    setTitle(title);
  }, [title, setTitle]);

  return null;
}
