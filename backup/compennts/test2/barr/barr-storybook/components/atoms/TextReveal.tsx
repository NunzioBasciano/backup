'use client';

import { WithChildren } from '@/types';
import { motion, useAnimation, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export type animationType = 'decode' | 'scrollTop';
export interface TextRevealProps
  extends WithChildren,
    React.HTMLAttributes<HTMLDivElement> {
  text: string;
  type?: animationType;
  animationChars?: string;
}

export const TextReveal = ({
  className,
  text,
  type,
  animationChars = 'abcdefghijklmnopqrstuvwxyz0123456789§$%&',
}: TextRevealProps) => {
  const minInterval = 100;
  const maxInterval = 200;
  const maxSteps = 10;
  const minSteps = 5;

  const textEl = useRef<HTMLDivElement>(null);

  const textLetters = Array.from(text);
  const textSpans: unknown[] = [];

  const inView = useInView(textEl);
  const controls = useAnimation();
  const [finished, setFinished] = useState(false);

  // Function to animate letter a random number of times until correct value is shown
  const AnimatedLetter = (
    textSpans: Array<{ textContent: string }>,
    originalValue: string[],
  ) => {
    textSpans.forEach((span: { textContent: string }, i: number) => {
      const animationSteps = Math.floor(
        Math.random() * (maxSteps - minSteps) + minSteps,
      );
      const animationInterval = Math.floor(
        Math.random() * (maxInterval - minInterval) + minInterval,
      );
      let stepsCount = 0;

      function _toggleChar() {
        if (stepsCount < animationSteps) {
          span.textContent =
            animationChars[Math.floor(Math.random() * animationChars.length)];
        } else {
          span.textContent = originalValue[i];
        }
      }

      function animate() {
        if (stepsCount <= animationSteps) {
          _toggleChar();
          stepsCount++;
          setTimeout(() => animate(), animationInterval);
        }
      }

      animate();
    });
  };

  // Function to set letter a random initial value
  const InitialAnimatedLetter = (textSpans: Array<{ textContent: string }>) => {
    textSpans.forEach((span: { textContent: string }) => {
      span.textContent =
        animationChars[Math.floor(Math.random() * animationChars.length)];
    });
  };

  // Wrap each letter on a span and add them to the textSpans array.
  // Replace original content with the spans
  function wrapLetters() {
    textLetters.forEach((letter) => {
      const span = document.createElement('span');
      span.classList.add('letter');
      span.textContent = letter;
      textSpans.push(span);
    });

    if (textEl.current) {
      textEl.current.innerHTML = '';
      textSpans.forEach((span) => {
        textEl.current?.appendChild(span as unknown as Node);
      });
    }
  }

  // Initialize demo
  useEffect(() => {
    if (type === 'decode' && !finished) {
      wrapLetters();
      InitialAnimatedLetter(textSpans as Array<{ textContent: string }>);
      if (inView && !finished) {
        setFinished(true);
        AnimatedLetter(
          textSpans as Array<{ textContent: string }>,
          textLetters,
        );
      }
    } else if (type === 'scrollTop') {
      if (inView) {
        controls.start({ y: 0 });
      }
    }
  }, [inView]);

  return type === 'decode' ? (
    <div ref={textEl} className={`${className ?? ''}`}>
      {text}
    </div>
  ) : type === 'scrollTop' ? (
    <div className={`overflow-hidden ${className ?? ''}`}>
      {text.split(' ').map((word, wordIndex) => (
        <div
          ref={textEl}
          key={wordIndex}
          className={`relative inline-block overflow-hidden`}
        >
          <motion.span
            className="inline-block mr-2"
            animate={controls}
            initial={{ y: '100%' }}
            transition={{
              duration: 0.5,
              delay: wordIndex * 0.01,
              ease: 'easeInOut',
            }}
          >
            {word.split('').map((letter, letterIndex) => (
              <motion.span key={letterIndex} className="inline-block">
                {letter}
              </motion.span>
            ))}
          </motion.span>
        </div>
      ))}
    </div>
  ) : (
    <div className={`${className ?? ''}`}>{text}</div>
  );
};
