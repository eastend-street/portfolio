import React, { FC } from 'react';

interface ContentWrapperProps {
  children: React.ReactNode;
}

const ContentWrapper: FC<ContentWrapperProps> = ({ children }) => (
  <div className="max-w-[1280px] mx-auto">{children}</div>
);

export default ContentWrapper;
