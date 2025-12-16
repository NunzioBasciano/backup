import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import { TextReveal } from '@/components';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Atoms/Text Reveal',
  component: TextReveal,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {},
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  args: { onClick: fn() },
} satisfies Meta<typeof TextReveal>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
  args: {
    children: 'TextReveal',
    text: `Innovation through impactful digital product`,
    className: 'text-2xl text-textColor',
  },
};

export const Decode: Story = {
  args: {
    text: `Siamo uno studio di design e sviluppo. Creiamo software web e mobile su misura.`,
    type: 'decode',
    className: 'text-2xl w-[50vw] text-balance text-textColor',
  },
};

export const ScrollTop: Story = {
  args: {
    text: `Siamo uno studio di design e sviluppo. Creiamo software web e mobile su misura.`,
    type: 'scrollTop',
    className: 'text-2xl w-[50vw] text-balance text-textColor',
  },
};
