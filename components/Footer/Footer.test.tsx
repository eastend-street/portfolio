import { render, screen } from '@testing-library/react';
import { GITHUB_URL, LINKEDIN_URL } from 'constants/info';
import { Footer } from './Footer';

describe('<Footer />', () => {
  test('renders GitHub and LinkedIn social links and copyright', () => {
    render(<Footer />);

    const githubImg = screen.getByAltText('Github');
    expect(githubImg.closest('a')).toHaveAttribute('href', GITHUB_URL);

    const linkedinImg = screen.getByAltText('LinkedIn');
    expect(linkedinImg.closest('a')).toHaveAttribute('href', LINKEDIN_URL);

    expect(
      screen.getByText(/Jun Yamada \d{4} All rights reserved\./),
    ).toBeInTheDocument();
  });
});
