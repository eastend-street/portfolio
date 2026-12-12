import type { Preview } from '@storybook/nextjs';
import GlobalStyle from '../styles/GlobalStyle';
import Theme from '../styles/theme';

const preview: Preview = {
  decorators: [
    (Story) => (
      <Theme>
        <GlobalStyle />
        <Story />
      </Theme>
    ),
  ],
};

export default preview;
