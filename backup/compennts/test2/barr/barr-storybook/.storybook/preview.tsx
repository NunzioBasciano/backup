import React from 'react';
import type { Preview } from '@storybook/react';
import { ThemeProviders } from '../theme';
import { useTheme } from 'next-themes';
import '../app/globals.css';
import '@/theme/theme.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'dark',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
        ],
        showName: true,
        dynamicTitle: true,
        changeTitle: (theme: string) => `${theme} mode`,
      },
    },
  },
  decorators: [
    (Story, context) => (
      <ThemeProviders>
        <ThemeSync context={context as unknown as { globals: { theme: string } }}>
          <div className={`${context.globals.theme} bg-bgColor`}>
            <Story />
          </div>
        </ThemeSync>
      </ThemeProviders>
    ),
  ],
};

// Separate component to handle theme synchronization
const ThemeSync = ({ 
  children, 
  context 
}: { 
  children: React.ReactNode; 
  context: { globals: { theme: string } } 
}) => {
  const { setTheme } = useTheme();
  
  React.useEffect(() => {
    setTheme(context.globals.theme);
  }, [context.globals.theme, setTheme]);

  return <>{children}</>;
};

export default preview;
