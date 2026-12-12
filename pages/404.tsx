import React from 'react';
import { LinkButton } from 'components/shared/Button';

const NotFound: React.FC = () => (
  <div className="min-h-screen flex flex-col justify-center items-center">
    <h1 className="text-[1.5rem] text-center">404 Page not found</h1>
    <p className="text-center">
      Sorry, I couldn&apos;t find the page...
      <br />
      Please click the button below to go back to the Homepage.
    </p>
    <LinkButton name="Go to Homepage" href="/" target="_self" />
  </div>
);

export default NotFound;
