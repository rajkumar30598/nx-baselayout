import type { Decorator, Preview } from '@storybook/react';
import { THEME_NAMES, DEFAULT_THEME } from '../src/theme/index.js';
// Design-system Tailwind layer: Tailwind + per-theme CSS variables + tokens.
import '../src/theme/styles/theme.css';

const withTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme ?? DEFAULT_THEME;
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }
  return (
    <div className="bg-background text-foreground min-h-24 p-6">
      <Story />
    </div>
  );
};

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
  globalTypes: {
    theme: {
      description: 'Active design-system theme',
      defaultValue: DEFAULT_THEME,
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: THEME_NAMES.map((name) => ({ value: name, title: name })),
        dynamicTitle: true,
      },
    },
  },
  decorators: [withTheme],
};

export default preview;
