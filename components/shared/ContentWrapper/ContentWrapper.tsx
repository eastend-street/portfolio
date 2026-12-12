import type { ReactNode } from 'react';

interface ContentWrapperProps {
  children: ReactNode;
}

export default function ContentWrapper({ children }: ContentWrapperProps) {
  return <div className="max-w-[1280px] mx-auto">{children}</div>;
}
