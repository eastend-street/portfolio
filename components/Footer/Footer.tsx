import Image from 'next/image';
import ExternalLink from 'components/shared/ExternalLink';
import { GITHUB_URL, LINKEDIN_URL } from 'constants/info';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-white text-center pt-32 pb-12 max-[600px]:py-12">
      <div className="flex justify-center items-center gap-4">
        <ExternalLink href={GITHUB_URL}>
          <Image
            src="/assets/images/logo/github.png"
            alt="Github"
            width={120}
            height={121}
            className="block h-8 w-auto transition-opacity duration-500 hover:opacity-70"
          />
        </ExternalLink>
        <ExternalLink href={LINKEDIN_URL}>
          <Image
            src="/assets/images/logo/linkedin.png"
            alt="LinkedIn"
            width={256}
            height={256}
            className="block h-8 w-auto transition-opacity duration-500 hover:opacity-70"
          />
        </ExternalLink>
      </div>
      <p className="text-center text-[#aea9a5] mt-4">
        &copy; Jun Yamada {CURRENT_YEAR} All rights reserved.
      </p>
    </footer>
  );
}
