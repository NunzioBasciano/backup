import React from "react";
import Image from "next/image";
import DesktopMenu from "./DesktopMenu";
import { SearchOutlined } from "@ant-design/icons";
import Link from "next/link";
import { MenuMobile } from "./MenuMobile";

function Header() {
  return (
    <header
      id="header"
      className="bg-brand-navy p-[16px] text-white flex items-center justify-between shadow-xl/30 z-10"
    >
      <Link href="/">
        <Image
          src={"/favicon.svg"}
          width={24}
          height={24}
          alt="brand logo"
          className="bg-white rounded-full z-10"
        />
      </Link>
      <DesktopMenu />
      <div className="flex gap-[16px] items-center">
        <SearchOutlined style={{ color: "var(--accent)" }} />
        <MenuMobile />
      </div>
    </header>
  );
}

export default Header;
