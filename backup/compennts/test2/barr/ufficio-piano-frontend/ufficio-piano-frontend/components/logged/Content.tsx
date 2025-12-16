import { ContentProps } from '@/types/logged/content';
import React from 'react';

function Content(props: ContentProps) {
  const { children, sideCard, flexCol, gap } = props;
  return (
    <section
      className={`mt-[30px] flex justify-between w-full ${flexCol ? flexCol : ''} ${gap ? gap : 'gap-[20px] '}`}
    >
      {children}
      {sideCard}
    </section>
  );
}

export default Content;
