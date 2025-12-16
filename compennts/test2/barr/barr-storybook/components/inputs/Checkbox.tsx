'use client';

import { TailwindProps } from '@/types';
import { useState } from 'react';

export interface CheckboxProps
  extends TailwindProps,
    React.HTMLProps<HTMLInputElement> {
  /** How large should the button be? */
  dimension?: 'small' | 'medium' | 'large';
  reverse?: boolean;
  label?: string;
  error?: boolean;
  initialChecked: boolean;
}

/** grey-700 UI component for user interaction */
export const Checkbox = ({
  className,
  dimension = 'medium',
  reverse = false,
  id,
  label,
  error,
  disabled,
  initialChecked,
  onChange,
  ...rest
}: CheckboxProps) => {
  const [isChecked, setIsChecked] = useState(initialChecked);

  const smallSizes = 'text-sm w-4 h-4';
  const mediumSizes = 'text-base w-5 h-5';
  const largeSizes = 'text-lg w-6 h-6';
  const smallSizesIcon = 'w-3 h-3';
  const mediumSizesIcon = 'w-4 h-4';
  const largeSizesIcon = 'w-5 h-5';

  return (
    <div
      className={`${className ?? ''} checkbox flex items-center  ${reverse ? 'flex-row-reverse' : ''}`}
    >
      <div className={`relative`}>
        <input
          {...rest}
          id={id}
          type="checkbox"
          className={`peer block appearance-none border-2 rounded-[4px] bg-transparent shrink-0 ${error ? 'border-red-500' : 'border-grey-700 dark:border-grey-500 '} checked:bg-grey-700 dark:checked:bg-grey-500 ${!disabled ? (!isChecked ? 'hover:bg-grey-700/10 dark:hover:bg-grey-300/10' : 'hover:bg-opacity-90') : ''}
              ${disabled ? 'opacity-50' : 'cursor-pointer'}
              ${dimension === 'small' && smallSizes}
              ${dimension === 'medium' && mediumSizes}
              ${dimension === 'large' && largeSizes}
            `}
          onChange={(value) => {
            if (onChange) {
              onChange(value);
            }
            setIsChecked(!isChecked);
          }}
          disabled={disabled}
        />
        <svg
          className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden peer-checked:block
              ${dimension === 'small' && smallSizesIcon}
              ${dimension === 'medium' && mediumSizesIcon}
              ${dimension === 'large' && largeSizesIcon}
            `}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      {label ? (
        <label
          htmlFor={id}
          className={`text-textColor
          ${reverse ? 'pr-2' : 'pl-2'}
          ${disabled ? 'opacity-50' : 'cursor-pointer'}
          ${dimension === 'small' && 'text-sm'}
          ${dimension === 'medium' && 'text-base'}
          ${dimension === 'large' && 'text-lg'}
        `}
        >
          {label}
        </label>
      ) : null}
    </div>
  );
};
