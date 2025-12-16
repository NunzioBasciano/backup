import type { Meta, StoryObj } from '@storybook/react';

import { Checkbox } from '../../components/inputs/Checkbox';
import { useForm } from 'react-hook-form';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Inputs/Checkbox',
  component: Checkbox,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {},
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

type FormProps = {
  privacyPolicy: boolean;
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        privacyPolicy: false,
      },
    });

    const { register } = form;

    return (
      <Checkbox
        {...args}
        id="privacyPolicy"
        label="Checkbox"
        initialChecked={false}
        {...register('privacyPolicy')}
      />
    );
  },
  args: {
    id: 'privacyPolicy',
    label: 'Checkbox',
    initialChecked: false,
  },
};

export const Reverse: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        privacyPolicy: false,
      },
    });

    const { register } = form;

    return (
      <Checkbox
        {...args}
        id="privacyPolicy"
        label="Checkbox"
        initialChecked={false}
        {...register('privacyPolicy')}
      />
    );
  },
  args: {
    id: 'privacyPolicy',
    label: 'Checkbox',
    reverse: true,
    initialChecked: false,
  },
};

export const Small: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        privacyPolicy: false,
      },
    });

    const { register } = form;

    return (
      <Checkbox
        {...args}
        id="privacyPolicy"
        label="Checkbox"
        initialChecked={false}
        {...register('privacyPolicy')}
      />
    );
  },
  args: {
    id: 'privacyPolicy',
    label: 'Checkbox',
    dimension: 'small',
    initialChecked: false,
  },
};

export const Medium: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        privacyPolicy: false,
      },
    });

    const { register } = form;

    return (
      <Checkbox
        {...args}
        id="privacyPolicy"
        label="Checkbox"
        initialChecked={false}
        {...register('privacyPolicy')}
      />
    );
  },
  args: {
    id: 'privacyPolicy',
    label: 'Checkbox',
    initialChecked: false,
  },
};

export const Large: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        privacyPolicy: false,
      },
    });

    const { register } = form;

    return (
      <Checkbox
        {...args}
        id="privacyPolicy"
        label="Checkbox"
        initialChecked={false}
        {...register('privacyPolicy')}
      />
    );
  },
  args: {
    id: 'privacyPolicy',
    label: 'Checkbox',
    dimension: 'large',
    initialChecked: false,
  },
};

export const Required: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        privacyPolicy: false,
      },
    });

    const {
      register,
      formState: { errors },
    } = form;

    return (
      <Checkbox
        {...args}
        id="privacyPolicy"
        label="Checkbox"
        initialChecked={false}
        error={!!errors.privacyPolicy}
        {...register('privacyPolicy', {
          required: {
            value: true,
            message: 'You must agree to the privacy policy.',
          },
        })}
      />
    );
  },
  args: {
    id: 'privacyPolicy',
    label: 'Checkbox',
    initialChecked: false,
  },
};

export const Disabled: Story = {
  render: function Component(args) {
    const form = useForm<FormProps>({
      mode: 'onChange',
      defaultValues: {
        privacyPolicy: false,
      },
    });

    const { register } = form;

    return (
      <Checkbox
        {...args}
        id="privacyPolicy"
        label="Checkbox"
        initialChecked={false}
        disabled
        {...register('privacyPolicy')}
      />
    );
  },
  args: {
    id: 'privacyPolicy',
    label: 'Checkbox',
    initialChecked: false,
  },
};
