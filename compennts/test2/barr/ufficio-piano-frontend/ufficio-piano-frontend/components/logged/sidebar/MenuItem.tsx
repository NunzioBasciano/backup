import Link from 'next/link';
import React from 'react';
import { useSelectedLayoutSegment } from 'next/navigation';
import { MenuItemProps } from './MenuLinks';
function MenuItem(props: MenuItemProps) {
  const { href, ImageComponent, textLink, targetSegment } = props;
  const activeSegment = useSelectedLayoutSegment();
  return (
    <Link
      className={`${activeSegment === targetSegment ? 'bg-white' : ''} flex items-center gap-[8px] py-[6.5px] px-[8px]`}
      href={href}
    >
      <ImageComponent className="w-[18px] h-[18px] fill-gray-800" />
      {textLink}
    </Link>
  );
}

export default MenuItem;
