import React from 'react';
import Heading from './Heading';
import { HeaderProps } from '@/types/logged/header';

function Header(props: HeaderProps) {
  const { title, children, hasThreeChildren, children2 } = props;
  return (
    <>
      {!hasThreeChildren ? (
        <header className="flex justify-between items-center">
          <Heading type="h1" title={title} />
          <div className="flex gap-[10px] h-[34px]">{children}</div>
        </header>
      ) : (
        <header className="flex justify-between items-center">
          <div className="flex items-center gap-[10px] ">
            <Heading type="h1" title={title} />
            {children}
          </div>
          <div className="">{children2}</div>
        </header>
      )}
    </>
  );
}

export default Header;
