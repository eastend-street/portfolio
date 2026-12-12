import Image from 'next/image';
import ContentWrapper from 'components/shared/ContentWrapper';
import Skills from './Skills';

export default function About() {
  return (
    <div id="about" className="bg-white pt-20 pb-40 max-[600px]:py-12">
      <ContentWrapper>
        <h2 className="text-[2.125rem] text-center mb-20 max-[600px]:mb-12">
          ABOUT
        </h2>
        <div className="flex w-[80%] mx-auto max-[960px]:flex-col max-[600px]:w-[90%]">
          <div className="text-center flex-1">
            <Image
              src="/assets/images/profile.png"
              alt="profile"
              width={439}
              height={523}
              className="w-1/2 h-auto mx-auto"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-[2rem] font-normal m-0 max-[600px]:mt-8 max-[600px]:text-center">
              Jun Yamada
            </h3>
            <p className="text-[1.1rem] leading-[1.8rem] mb-0 max-[600px]:mt-8">
              Front end engineer with 8&#43; years of experience in software and
              systems engineering. Specializes in React, TypeScript, and
              JavaScript. Keen on writing readable and maintainable code.
            </p>
            <Skills />
          </div>
        </div>
      </ContentWrapper>
    </div>
  );
}
