import React from "react";
import {
  FacebookOutlined,
  XOutlined,
  InstagramOutlined,
  YoutubeOutlined,
} from "@ant-design/icons";
import Link from "next/link";
function Footer() {
  return (
    <footer className="bg-brand-navy p-[16px] text-white flex flex-col items-center gap-[24px]">
      <ul id="footer" className="flex gap-[16px] items-center justify-center">
        <li>
          <Link
            href={"https://www.facebook.com/simracingfastlane"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FacebookOutlined />
          </Link>
        </li>
        <li>
          <Link
            href={"https://www.facebook.com/simracingfastlane"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <XOutlined />
          </Link>
        </li>
        <li>
          <Link
            href={"https://www.facebook.com/simracingfastlane"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramOutlined />
          </Link>
        </li>
        <li>
          <Link
            href={"https://www.facebook.com/simracingfastlane"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <YoutubeOutlined />
          </Link>
        </li>
      </ul>
      <div className="text-center">
        <p>
          Copyright &copy; 2025{" "}
          <Link href="/" className="text-white px-[4px]">
            SimRaceBlog
          </Link>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
