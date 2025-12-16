'use client';

import React from 'react';
import { TailwindProps, WithChildren } from '@/types';
import Image from 'next/image';
import { motion } from 'motion/react';

export interface ButtonProps
  extends TailwindProps,
    WithChildren,
    React.HTMLProps<HTMLButtonElement> {
  /** Is this the principal call to action on the page? */
  type?: 'contained' | 'outlined' | 'text' | 'link';
  /** How large should the button be? */
  dimension?: 'small' | 'medium' | 'large';
  /** Optional click handler */
  onClick?: () => void;
  /** Is the button loading? */
  isLoading?: boolean;
}

/** Primary UI component for user interaction */
export const Button = ({
  className,
  children,
  type = 'contained',
  dimension = 'medium',
  isLoading = false,
  onClick,
  ...rest
}: ButtonProps) => {
  const smallSizes = `text-sm ${type !== 'link' && 'px-3 py-1.5'}`;
  const mediumSizes = `text-base ${type !== 'link' && 'px-4 py-2'}`;
  const largeSizes = `text-lg ${type !== 'link' && 'px-8 py-4'}`;

  return (
    <button
      {...rest}
      className={`${className ?? ''} button inline-flex no-underline min-w-20 text-center items-center justify-center
        ${type === 'contained' && `rounded-md text-bgColor bg-grey-700 dark:bg-grey-200 hover:bg-opacity-90`}
        ${type === 'outlined' && `rounded-md border text-textColor border-grey-700 dark:border-grey-200 hover:bg-grey-700/10 dark:hover:bg-grey-200/10`}
        ${type === 'text' && `border-b text-textColor border-grey-700 dark:border-grey-200 hover:bg-grey-700/10 dark:hover:bg-grey-200/10`}
        ${type === 'link' && `text-textColor border-grey-700 dark:border-grey-200`}
        ${dimension === 'small' && smallSizes}
        ${dimension === 'medium' && mediumSizes}
        ${dimension === 'large' && largeSizes}
      `}
      onClick={onClick}
    >
      {isLoading ? (
        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Image
            src="/loading-circle.svg"
            alt="Loading"
            className="w-6 h-6"
            width={24}
            height={24}
          />
        </motion.div>
      ) : (
        children
      )}
    </button>
  );
};
