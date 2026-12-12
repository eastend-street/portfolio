import type { Preview } from '@storybook/nextjs';
import '../styles/fonts.css';
import '../styles/globals.css';

const preview: Preview = {
  decorators: [(Story) => <Story />],
};

export default preview;
