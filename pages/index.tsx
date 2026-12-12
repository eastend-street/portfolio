import React from 'react';
import Layout from 'components/Layout';
import Hero from 'components/Hero';
import About from 'components/About';

const Home: React.FC = () => (
  <Layout>
    <Hero />
    <About />
  </Layout>
);

export default Home;
