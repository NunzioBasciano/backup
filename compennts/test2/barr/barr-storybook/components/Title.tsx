import { WithChildren } from '@/types';
import { JSX } from 'react';
import { animationType, TextReveal } from './atoms';

export interface TitleProps extends WithChildren {
  title: string;
  animationTitle?: animationType;
  tagTitle?: string;
  animationTagTitle?: animationType;
  level: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size?: 'small' | 'medium' | 'large';
}

export const Title = ({
  children,
  level,
  title,
  animationTitle,
  tagTitle,
  animationTagTitle,
  size = 'medium',
}: TitleProps) => {
  const TitleComponent = level as keyof JSX.IntrinsicElements;
  return (
    <div className="flex flex-col gap-2">
      {tagTitle && (
        <TextReveal
          text={tagTitle}
          type={animationTagTitle}
          className="uppercase leading-[130%] text-lightTextColor"
        >
          {children}
        </TextReveal>
      )}
      <TextReveal
        text={title}
        type={animationTitle}
        className={`${size === 'small' ? 'text-2xl' : size === 'medium' ? 'text-4xl' : 'text-6xl'} leading-[120%] text-textColor`}
      >
        <TitleComponent>{children}</TitleComponent>
      </TextReveal>
    </div>
  );
};
