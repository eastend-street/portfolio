import React, { useEffect } from 'react';
import { NextComponentType } from 'next';
import { AppContext, AppInitialProps, AppProps } from 'next/app';
import TagManager from 'react-gtm-module';

import 'styles/fonts.css';
import 'styles/globals.css';

const MyApp: NextComponentType<AppContext, AppInitialProps, AppProps> = ({
  Component,
  pageProps,
}) => {
  useEffect(() => {
    TagManager.initialize({ gtmId: 'GTM-P3NGSH3' });
  }, []);

  return <Component {...pageProps} />;
};

export default MyApp;
