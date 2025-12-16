import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import React from "react";

interface NavLinkProps {
  href: string;
  segment: string;
  textLabel: string;
}

function NavLink(props: NavLinkProps) {
  const { href, segment, textLabel } = props;
  const activeSegment = useSelectedLayoutSegment();
  return (
    <Link
      href={href}
      className={
        activeSegment === segment
          ? "text-brand-white text-[16px] font-medium leading-[100%]"
          : "text-brand-accent  text-[14px] font-normal leading-[100%]"
      }
    >
      {textLabel}
    </Link>
  );
}

export default NavLink;
