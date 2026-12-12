import { render, screen } from '@testing-library/react';
import { Header } from './Header';

describe('<Header />', () => {
  test('renders logo linking to homepage', () => {
    render(<Header />);
    const logo = screen.getByAltText('Jun Yamada Logo');
    expect(logo).toBeInTheDocument();
    expect(logo.closest('a')).toHaveAttribute('href', '/');
  });
});
