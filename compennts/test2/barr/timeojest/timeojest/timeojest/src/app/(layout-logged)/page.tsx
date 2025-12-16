"use client";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

function FloatHome() {
  const router = useRouter();
  useEffect(() => {
    router.push("/float");
  }, []);
  return <></>;
}

export default FloatHome;
