import React from 'react';
import Link, { LinkProps } from 'next/link';
import Button from './Button';

interface LinkButtonProps extends LinkProps {
  name: string;
  href: string;
  target?: string;
}

const LinkButton: React.FC<LinkButtonProps> = ({
  name,
  href,
  target = '_self',
  ...restProps
}) => (
  <Link href={href} target={target} data-testid={`link-${name}`} {...restProps}>
    <Button>{name}</Button>
  </Link>
);

export default LinkButton;
