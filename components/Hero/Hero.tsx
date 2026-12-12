import React from 'react';

const Hero: React.FC = () => (
  <div
    id="hero"
    className="h-[calc(95vh-4rem)] max-[600px]:min-h-[calc(95vh-3.5rem)] flex justify-center items-center max-w-[1280px] mx-auto max-h-[1080px]"
  >
    <h1 className="text-[3.5rem] font-normal text-center -mt-16 w-[80%] max-[1280px]:text-[3rem] max-[830px]:text-[2.2rem] max-[830px]:w-[95%] max-[650px]:text-[2rem] max-[650px]:-mt-14 max-[350px]:text-[1.7rem] animate-[fadeIn_1s_linear_forwards]">
      Hello. I&apos;m Jun, a Front End Engineer
    </h1>
  </div>
);

export default Hero;
