import { LinkProps } from "next/link";
import React, { ComponentProps } from "react";

export interface TailwindProps {
  className?: ComponentProps<"div">["className"];
}

export interface WithChildren {
  children?: React.ReactNode;
}

export interface PaginateListingProps {
  current_page: number;
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  next_page_url: string;
  path: string;
  per_page: number;
  prev_page_url: string;
  to: number;
  total: number;
}

export interface NavLinkProps extends React.HTMLProps<LinkProps> {
  href: string;
  label: string;
  icon?: string;
  onlySuperAdmin?: boolean;
  onlyAdmin?: boolean;
  onlyOperator?: boolean;
}

export interface NavigationProps {
  title: string;
  links: NavLinkProps[];
  onlyAdmin?: boolean;
}
