'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface LinkCustomProps {
  border?: string;
  textButton?: string;
  link: string;
}

function LinkCustom(props: LinkCustomProps) {
  const { textButton, link } = props;
  const router = useRouter();
  return (
    <Link
      href={`${link}`}
      className={`bg-indigo_base text-gray50 py-[4px] px-[15px] font-inter font-normal text-[14px] tracking-0 leading-[24px] border-[1px] border-indigo_base min-w-fit `}
      /*  onClick={() => router.push(`${link}`)} */
    >
      {textButton}
    </Link>
  );
}

export default LinkCustom;
