import type { Meta, StoryObj } from '@storybook/react';

import { Title } from '@/components';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Components/Title',
  component: Title,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {},
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  args: {},
} satisfies Meta<typeof Title>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
  args: {
    title:
      'Aiutiamo le aziende ad affrontare le sfide e a cogliere nuove opportunità, unendo competenze e creatività per dare vita a prodotti digitali eccellenti.',
    tagTitle: 'What we do',
    level: 'h1',
  },
};

export const Animated: Story = {
  args: {
    title:
      'Aiutiamo le aziende ad affrontare le sfide e a cogliere nuove opportunità, unendo competenze e creatività per dare vita a prodotti digitali eccellenti.',
    animationTitle: 'scrollTop',
    tagTitle: 'What we do',
    animationTagTitle: 'decode',
    level: 'h1',
  },
};
