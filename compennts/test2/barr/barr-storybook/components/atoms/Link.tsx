'use client';

import React from 'react';
import { TailwindProps, WithChildren } from '@/types';

export type Cta = {
  _type: 'cta';
  ctaLabel?: string;
  ctaLink?: {
    type?: 'internal' | 'external' | 'custom';
    externalLink?: {
      href?: string;
      blank?: boolean;
    };
    internalLink?: {
      seo: {
        seoSlug?: string;
      };
    };
    customLink?: string;
  };
};

export interface LinkProps
  extends TailwindProps,
    WithChildren,
    React.HTMLProps<HTMLAnchorElement> {
  /** Is this the principal call to action on the page? */
  type?: 'contained' | 'outlined' | 'text' | 'link';
  /** How large should the button be? */
  dimension?: 'small' | 'medium' | 'large';
  /** Cta Link Sanity Structure */
  link?: Cta['ctaLink'];
  /** Optional click handler */
  onClick?: () => void;
}

/** grey-700 UI component for user interaction */
export const Link = ({
  className,
  children,
  type = 'link',
  dimension = 'medium',
  link,
  onClick,
  ...rest
}: LinkProps) => {
  if (!link) return null;

  const href =
    link.type === 'external'
      ? (link.externalLink?.href ?? '#')
      : link.type === 'custom'
        ? (link.customLink ?? '#')
        : link.internalLink?.seo.seoSlug
          ? `/${link.internalLink.seo.seoSlug}`
          : '#';

  const target =
    link.type === 'external' && link.externalLink?.blank ? '_blank' : undefined;

  const smallSizes = `text-sm ${type !== 'link' && 'px-2 py-0.5'}`;
  const mediumSizes = `text-base ${type !== 'link' && 'px-3 py-1'}`;
  const largeSizes = `text-lg ${type !== 'link' && 'px-4 py-2'}`;

  return (
    <a
      {...rest}
      className={`${className ?? ''} button group transition-all inline-flex no-underline relative
      ${type === 'contained' && `rounded-md text-bgColor bg-grey-700 dark:bg-grey-200 hover:bg-opacity-90`}
      ${type === 'outlined' && `rounded-md border text-textColor border-grey-700 dark:border-grey-200 hover:bg-grey-700/10 dark:hover:bg-grey-200/10`}
      ${type === 'text' && `border-b text-textColor border-grey-700 dark:border-grey-200 hover:bg-grey-700/10 dark:hover:bg-grey-200/10`}
      ${type === 'link' && `text-textColor border-grey-700 dark:border-grey-200`}
      ${dimension === 'small' && smallSizes}
      ${dimension === 'medium' && mediumSizes}
      ${dimension === 'large' && largeSizes}
    `}
      href={href}
      target={target}
      onClick={onClick}
    >
      {children}
      <span className="absolute bottom-0 left-1/2 h-[1px] bg-grey-700 w-0 transition-all duration-300 ease-in-out transform -translate-x-1/2 group-hover:w-full"></span>
    </a>
  );
};
