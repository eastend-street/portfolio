import { render, screen } from '@testing-library/react';
import { ExternalLink } from './ExternalLink';

describe('<ExternalLink />', () => {
  test('renders anchor with noopener noreferrer for default _blank target', () => {
    render(
      <ExternalLink name="github" href="https://github.com/eastend-street">
        GitHub
      </ExternalLink>,
    );

    const link = screen.getByTestId('external-link-github');
    expect(link).toHaveAttribute('href', 'https://github.com/eastend-street');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveTextContent('GitHub');
  });

  test('omits rel when target is not _blank', () => {
    render(
      <ExternalLink href="https://example.com" target="_self">
        Example
      </ExternalLink>,
    );

    const link = screen.getByTestId('external-link-');
    expect(link).toHaveAttribute('target', '_self');
    expect(link).not.toHaveAttribute('rel');
  });

  test('renders children without anchor when href is undefined', () => {
    render(<ExternalLink href={undefined}>Plain Text</ExternalLink>);

    expect(screen.getByText('Plain Text')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
