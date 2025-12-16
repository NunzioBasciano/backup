"use client";

import { Breadcrumb } from "antd";
import Link from "next/link";
import React, { JSX, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { capitalize } from "@/function/capitalize";
import { useAppContext } from "@/context";

export function BreadCrumbRender() {
  const { titleContext } = useAppContext();
  const paths = usePathname();
  const pathNames = paths.split("/").filter((path) => path);
  const [breadcrumbItems, setBreadcrumbItems] = useState<
    { title: JSX.Element }[]
  >([]);

  useEffect(() => {
    const handleFetch = async () => {
      try {
        const filteredPath = pathNames.filter((el) => {
          return el !== "page" && el !== "database";
        });
        const items = await Promise.all(
          filteredPath.map(async (link, index) => {
            let href = `/${pathNames.slice(0, index + 1).join("/")}`;
            let title = decodeURIComponent(link);

            if (link.length > 10) {
              if (paths.includes("/page")) {
                title = titleContext;
              } else if (paths.includes("/database")) {
                title = titleContext;
              }
            }
            if (link === "projects") {
              href = "/float";
            }
            return {
              title: (
                <Link href={href}>{capitalize(title || titleContext)}</Link>
              ),
            };
          })
        );
        setBreadcrumbItems([...items]);
      } catch (error) {
        console.error("Errore nel fetch dei breadcrumbs:", error);
      } finally {
      }
    };

    handleFetch();
  }, [paths, titleContext]);
  return (
    <>
      {breadcrumbItems && (
        <div className="py-[10px]">
          <Breadcrumb
            className="breadcrumb leading-[20px]"
            items={breadcrumbItems}
          />
        </div>
      )}
    </>
  );
}
