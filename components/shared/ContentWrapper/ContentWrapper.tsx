import type { ReactNode } from 'react';

interface ContentWrapperProps {
  children: ReactNode;
}

export function ContentWrapper({ children }: ContentWrapperProps) {
  return <div className="max-w-[1280px] mx-auto">{children}</div>;
}
