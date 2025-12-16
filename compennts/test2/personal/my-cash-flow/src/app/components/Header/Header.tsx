import Link from "next/link";
import React from "react";
import Heading from "../Heading";

function Header() {
  return (
    <header className="p-[20px] flex justify-between items-center border-b-[0.5px] border-b-gray-400">
      <div className="flex items-center gap-[10px] ">
        <Link href={"/"}>
          <Heading type="h1" text="My CashFlow" />
        </Link>
      </div>
      <div className="flex gap-[10px]">
        <Link href={"/income"} className="">
          Entrate
        </Link>
        <Link href={"/costs"} className="">
          Uscite
        </Link>
      </div>
    </header>
  );
}

export default Header;
