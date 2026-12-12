import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';

const Header: React.FC = () => (
  <Container id="header">
    <Link href="/">
      <Logo src="assets/images/logo/logo.png" alt="Jun Yamada Logo" />
    </Link>
  </Container>
);

export default Header;

const Container = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
`;

const Logo = styled.img`
  max-height: 2rem;
  cursor: pointer;
  &:hover {
    opacity: 0.7;
  }
`;
