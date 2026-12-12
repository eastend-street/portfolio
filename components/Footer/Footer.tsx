import React from 'react';
import ExternalLink from 'components/shared/ExternalLink';
import { GITHUB_URL, LINKEDIN_URL } from 'constants/info';

const Footer: React.FC = () => (
  <footer className="bg-white text-center pt-32 pb-12 max-[600px]:py-12">
    <div className="flex justify-center items-center gap-4">
      <ExternalLink href={GITHUB_URL}>
        <img
          src="assets/images/logo/github.png"
          alt="Github"
          className="block h-8 transition-opacity duration-500 hover:opacity-70"
        />
      </ExternalLink>
      <ExternalLink href={LINKEDIN_URL}>
        <img
          src="assets/images/logo/linkedin.png"
          alt="LinkedIn"
          className="block h-8 transition-opacity duration-500 hover:opacity-70"
        />
      </ExternalLink>
    </div>
    <p className="text-center text-[#aea9a5] mt-4">
      &copy; Jun Yamada {new Date().getFullYear()} All rights reserved.
    </p>
  </footer>
);

export default Footer;
