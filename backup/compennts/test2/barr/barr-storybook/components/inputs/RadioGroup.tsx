'use client';

import { TailwindProps } from '@/types';

export type RadioOption = {
  value: string;
  label: string;
  id?: string;
};

export interface RadioGroupProps
  extends TailwindProps,
    React.HTMLProps<HTMLInputElement> {
  /** How large should the button be? */
  dimension?: 'small' | 'medium' | 'large';
  reverse?: boolean;
  options: RadioOption[];
  error?: boolean;
}

/** grey-700 UI component for user interaction */
export const RadioGroup = ({
  className,
  dimension = 'medium',
  reverse = false,
  options,
  error,
  disabled,
  ...rest
}: RadioGroupProps) => {
  const smallSizes = 'text-sm w-4 h-4';
  const mediumSizes = 'text-base w-5 h-5';
  const largeSizes = 'text-lg w-6 h-6';
  const smallSizesIcon = 'w-2 h-2';
  const mediumSizesIcon = 'w-2.5 h-2.5';
  const largeSizesIcon = 'w-3 h-3';

  return (
    <div className={`${className ?? ''} radio-group grid grid-cols-1 gap-2`}>
      {options.map((option, key) => (
        <div
          key={key}
          className={`flex items-center ${reverse ? 'flex-row-reverse' : ''}`}
        >
          <div
            className={`relative
            ${dimension === 'small' && smallSizes}
            ${dimension === 'medium' && mediumSizes}
            ${dimension === 'large' && largeSizes}
          `}
          >
            <input
              {...rest}
              className={`peer cursor-pointer appearance-none border-2 rounded-full
                ${!disabled ? 'hover:bg-grey-500/10' : 'pointer-events-none opacity-50'}
                ${error ? 'border-red-500' : 'border-grey-500 dark:border-grey-300'}
                ${dimension === 'small' && smallSizes}
                ${dimension === 'medium' && mediumSizes}
                ${dimension === 'large' && largeSizes}
              `}
              id={option.id}
              type="radio"
              value={option.value}
              disabled={disabled}
            />
            <div
              className={`rounded-full pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden peer-checked:block bg-grey-700 dark:bg-grey-100
              ${dimension === 'small' && smallSizesIcon}
              ${dimension === 'medium' && mediumSizesIcon}
              ${dimension === 'large' && largeSizesIcon}
            `}
            ></div>
          </div>
          <label
            htmlFor={option.id}
            className={`cursor-pointer text-textColor
            ${disabled ? 'pointer-events-none opacity-50' : ''}
            ${reverse ? 'pr-2' : 'pl-2'}
            ${dimension === 'small' && 'text-sm'}
            ${dimension === 'medium' && 'text-base'}
            ${dimension === 'large' && 'text-lg'}
          `}
          >
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
};
