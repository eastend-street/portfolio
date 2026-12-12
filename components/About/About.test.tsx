import { render, screen } from '@testing-library/react';
import SKILLS from 'constants/skills';
import { About } from './About';

describe('<About/>', () => {
  test('Render without crashing', () => {
    render(<About />);
    expect(screen.getByText('ABOUT')).toBeInTheDocument();
    expect(screen.getByAltText('profile')).toBeInTheDocument();
  });

  test('Renders all specialties with images', () => {
    render(<About />);
    SKILLS.specialties.forEach((skill) => {
      expect(screen.getByAltText(skill.name)).toBeInTheDocument();
      expect(screen.getByText(skill.name)).toBeInTheDocument();
    });
  });

  test('Formats other skills with commas and ", and " before the last item', () => {
    render(<About />);
    SKILLS.otherSkills.forEach((category) => {
      const lastSkill = category.skills[category.skills.length - 1];
      const regex = new RegExp(`^${lastSkill}$`);
      expect(screen.getByText(regex)).toBeInTheDocument();

      const item = screen.getByText(`${category.name}:`).closest('li');
      expect(item).not.toBeNull();
      const expectedList = `${category.skills.slice(0, -1).join(', ')}, and ${lastSkill}`;
      expect(item).toHaveTextContent(`${category.name}: ${expectedList}`);
    });
  });
});
