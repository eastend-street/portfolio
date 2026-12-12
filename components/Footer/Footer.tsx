import React from 'react';
import styled from 'styled-components';
import ExternalLink from 'components/shared/ExternalLink';
import { GITHUB_URL, LINKEDIN_URL } from 'constants/info';
import mq from 'styles/mediaQuery';

const Footer: React.FC = () => (
  <Container>
    <SocialLinks>
      <ExternalLink href={GITHUB_URL}>
        <SocialLogo src="assets/images/logo/github.png" alt="Github" />
      </ExternalLink>
      <ExternalLink href={LINKEDIN_URL}>
        <SocialLogo src="assets/images/logo/linkedin.png" alt="LinkedIn" />
      </ExternalLink>
    </SocialLinks>
    <Copyright>
      &copy; Jun Yamada {new Date().getFullYear()} All rights reserved.
    </Copyright>
  </Container>
);

export default Footer;

const Container = styled.footer`
  background-color: #fff;
  text-align: center;
  padding: 8rem 0 3rem;
  ${mq('xs')} {
    padding: 3rem 0;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
`;

const Copyright = styled.p`
  text-align: center;
  color: #aea9a5;
  margin-top: 1rem;
`;

const SocialLogo = styled.img`
  display: block;
  height: 2rem;
  transition: 0.5s;
  &:hover {
    opacity: 0.7;
  }
`;
