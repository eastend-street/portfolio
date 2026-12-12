import React from 'react';
import Link from 'next/link';

const Header: React.FC = () => (
  <header id="header" className="flex justify-between items-center p-4">
    <Link href="/">
      <img
        src="assets/images/logo/logo.png"
        alt="Jun Yamada Logo"
        className="max-h-8 cursor-pointer hover:opacity-70"
      />
    </Link>
  </header>
);

export default Header;
