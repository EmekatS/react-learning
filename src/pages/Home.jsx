import React from 'react'
import Nav from "../components/Nav";
import Hero from '../sections/Hero';
import Features from '../sections/Features';
import Footer from '../sections/Footer';

const Home = () => {
  return (
    <>
        <main className='z-[99999]'>
          <Nav />
          <Hero />
          <Features />
          <Footer />
        </main>
    </>
  )
}

export default Home