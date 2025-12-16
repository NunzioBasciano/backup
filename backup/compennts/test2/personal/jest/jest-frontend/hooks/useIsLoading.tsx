"use client";

import { useState } from "react";
import { useEffectOnce } from "usehooks-ts";

export const UseIsLoading = () => {
  const [isLoading, setIsLoading] = useState(false);

  useEffectOnce(() => {
    const handleEvent = (value: boolean) => {
      setIsLoading(value);
    };
    window.addEventListener("session:loading", () => handleEvent(true));
    window.addEventListener("session:ready", () => handleEvent(false));

    return () => {
      window.removeEventListener("session:loading", () => handleEvent(true));
      window.removeEventListener("session:ready", () => handleEvent(false));
    };
  });
  return isLoading;
};
