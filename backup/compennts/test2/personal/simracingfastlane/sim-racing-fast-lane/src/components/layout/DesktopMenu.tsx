"use client";
import React from "react";
import NavLink from "./NavLink";
import { navItems } from "@/app/_constant/navItems";

function DesktopMenu() {
  return (
    <nav className="hidden md:block">
      <ul className="flex gap-[16px]">
        {navItems.map((item, i) => (
          <li key={i}>
            <NavLink
              href={item.href}
              textLabel={item.textLabel}
              segment={item.segment}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default DesktopMenu;
