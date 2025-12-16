import type { Meta, StoryObj } from '@storybook/react';

import { RadioGroup, RadioOption } from '@/components';
import { useForm } from 'react-hook-form';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Inputs/Radio Group',
  component: RadioGroup,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {},
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const options: RadioOption[] = [
  {
    value: 'male',
    label: 'Male',
    id: 'male',
  },
  {
    value: 'female',
    label: 'Famele',
    id: 'famele',
  },
];

type FormProps = {
  gender: boolean;
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        gender: undefined,
      },
    });

    const { register } = form;

    return <RadioGroup {...args} {...register('gender')} />;
  },
  args: {
    options: options,
  },
};

export const Reverse: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        gender: undefined,
      },
    });

    const { register } = form;

    return <RadioGroup {...args} {...register('gender')} />;
  },
  args: {
    options: options,
    reverse: true,
  },
};

export const Small: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        gender: undefined,
      },
    });

    const { register } = form;

    return <RadioGroup {...args} {...register('gender')} />;
  },
  args: {
    options: options,
    dimension: 'small',
  },
};

export const Medium: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        gender: undefined,
      },
    });

    const { register } = form;

    return <RadioGroup {...args} {...register('gender')} />;
  },
  args: {
    options: options,
  },
};

export const Large: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        gender: undefined,
      },
    });

    const { register } = form;

    return <RadioGroup {...args} {...register('gender')} />;
  },
  args: {
    options: options,
    dimension: 'large',
  },
};

export const Required: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        gender: undefined,
      },
    });

    const {
      register,
      formState: { errors },
    } = form;

    return (
      <RadioGroup
        {...args}
        error={!!errors.gender}
        {...register('gender', {
          required: {
            value: true,
            message: 'You must select a gender.',
          },
        })}
      />
    );
  },
  args: {
    options: options,
  },
};

export const Disabled: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        gender: undefined,
      },
    });

    const { register } = form;

    return <RadioGroup {...args} {...register('gender')} disabled />;
  },
  args: {
    options: options,
  },
};
