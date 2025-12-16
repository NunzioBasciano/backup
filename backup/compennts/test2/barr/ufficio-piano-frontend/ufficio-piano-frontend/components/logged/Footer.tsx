import { Pagination } from 'antd';
import React, { ReactNode } from 'react';

interface FooterProps {
  children: ReactNode;
}

function Footer(props: FooterProps) {
  const { children } = props;
  return <footer className="">{children}</footer>;
}

export default Footer;
