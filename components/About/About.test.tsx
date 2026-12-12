import React from 'react';
import { render, screen } from '@testing-library/react';
import SKILLS from 'constants/skills';
import About from './About';

describe('<About/>', () => {
  test('Render without crashing', () => {
    render(<About />);
    expect(screen.getByText('ABOUT')).toBeInTheDocument();
  });

  test('Should have the last skill w/o comma in other skills', () => {
    render(<About />);
    SKILLS.otherSkills.forEach((category) => {
      const lastSkill = category.skills[category.skills.length - 1];
      const regex = new RegExp(`^${lastSkill}$`);
      expect(screen.getByText(regex)).toBeInTheDocument();
    });
  });
});
