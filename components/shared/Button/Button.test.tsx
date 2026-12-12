import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { Button } from './Button';
import { LinkButton } from './LinkButton';

describe('<Button />', () => {
  test('renders children and handles click events', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    const button = screen.getByRole('button', { name: 'Click me' });
    expect(button).toBeInTheDocument();
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

describe('<LinkButton />', () => {
  test('renders link with default _self target and button label', () => {
    render(<LinkButton name="Home" href="/" />);

    const link = screen.getByTestId('link-Home');
    expect(link).toHaveAttribute('href', '/');
    expect(link).toHaveAttribute('target', '_self');
    expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument();
  });

  test('supports custom target attribute', () => {
    render(<LinkButton name="Docs" href="/docs" target="_blank" />);

    expect(screen.getByTestId('link-Docs')).toHaveAttribute('target', '_blank');
  });
});
