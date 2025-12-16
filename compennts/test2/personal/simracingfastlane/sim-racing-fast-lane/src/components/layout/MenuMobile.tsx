"use client";

import * as React from "react";
import { MenuOutlined } from "@ant-design/icons";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { navItems } from "@/app/_constant/navItems";
import NavLink from "./NavLink";

export function MenuMobile() {
  const [open, setOpen] = React.useState(false);

  return (
    <div id="burger" className="md:hidden max-h-[24px]">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="justify-between bg-brand-navy border-none p-0 max-h-[24px] hover:bg-brand-navy"
          >
            <MenuOutlined />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 bg-brand-navy  border-brand-navy">
          <nav className="bg-brand-navy flex flex-col gap-[16px] p-[16px] text-center">
            {navItems.map((item, i) => (
              <NavLink
                key={i}
                href={item.href}
                segment={item.segment}
                textLabel={item.textLabel}
              />
            ))}
          </nav>
        </PopoverContent>
      </Popover>
    </div>
  );
}
