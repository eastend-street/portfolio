import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import TagManager from 'react-gtm-module';
import 'styles/fonts.css';
import 'styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    TagManager.initialize({ gtmId: 'GTM-P3NGSH3' });
  }, []);

  return <Component {...pageProps} />;
}
