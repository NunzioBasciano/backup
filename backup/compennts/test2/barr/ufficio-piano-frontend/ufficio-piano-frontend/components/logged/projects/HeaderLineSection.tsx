import React from 'react';
import Heading from '../Heading';
import { HeaderLineSectionProps } from '@/types/logged/projects/headerLineSectionProps';

function HeaderLineSection(props: HeaderLineSectionProps) {
  const { title, marginBottom } = props;
  return (
    <div
      className={`flex items-center gap-[10px] ${marginBottom ? marginBottom : 'mb-[20px]'}`}
    >
      <Heading type="h2" title={title} lineHeigth="24px" />
      <div className="w-full bg-gray_10 h-[1px]"></div>
    </div>
  );
}

export default HeaderLineSection;
