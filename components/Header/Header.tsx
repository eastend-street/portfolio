import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header id="header" className="flex justify-between items-center p-4">
      <Link href="/">
        <Image
          src="/assets/images/logo/logo.png"
          alt="Jun Yamada Logo"
          width={50}
          height={45}
          className="h-8 w-auto cursor-pointer hover:opacity-70"
        />
      </Link>
    </header>
  );
}
