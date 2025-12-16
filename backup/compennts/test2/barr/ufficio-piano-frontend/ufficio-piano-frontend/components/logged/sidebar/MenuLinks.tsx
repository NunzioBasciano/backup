'use client';
import React from 'react';
import MenuItem from './MenuItem';
import { ElementType } from 'react';
export interface MenuLinksProps {
  menuLinksArray: MenuItemProps[];
}

export interface MenuItemProps {
  href: string;
  ImageComponent: ElementType;
  textLink: string;
  targetSegment: string | null;
}

function MenuLinks(props: MenuLinksProps) {
  const { menuLinksArray } = props;

  return (
    <ul className="list-none flex flex-col gap-[11px] text-gray-800 font-normal text-[14px] leading-[100%] tracking-[0px] whitespace-nowrap">
      {menuLinksArray &&
        menuLinksArray.map((item, i) => (
          <li key={i} className="">
            <MenuItem
              href={item.href}
              ImageComponent={item.ImageComponent}
              textLink={item.textLink}
              targetSegment={item.targetSegment}
            />
          </li>
        ))}
    </ul>
  );
}

export default MenuLinks;
