import type { ComponentPropsWithoutRef } from 'react';

export default function Button(props: ComponentPropsWithoutRef<'button'>) {
  return (
    <button
      className="text-inherit block bg-transparent border border-black/70 rounded-none py-[0.7rem] px-2 my-2 mx-4 w-48 transition-opacity duration-300 cursor-pointer outline-none font-sans max-[600px]:m-2 hover:opacity-70"
      {...props}
    />
  );
}
