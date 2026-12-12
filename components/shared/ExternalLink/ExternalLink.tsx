import type { ReactNode } from 'react';

interface ExternalLinkProps {
  name?: string;
  href?: string;
  children: ReactNode;
  target?: string;
}

export default function ExternalLink({
  name = '',
  href,
  target = '_blank',
  children,
}: ExternalLinkProps) {
  if (!href) {
    return <>{children}</>;
  }

  return (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      data-testid={`external-link-${name}`}
    >
      {children}
    </a>
  );
}
