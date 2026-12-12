import Link, { LinkProps } from 'next/link';
import Button from './Button';

interface LinkButtonProps extends LinkProps {
  name: string;
  href: string;
  target?: string;
}

export default function LinkButton({
  name,
  href,
  target = '_self',
  ...restProps
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      target={target}
      data-testid={`link-${name}`}
      {...restProps}
    >
      <Button>{name}</Button>
    </Link>
  );
}
