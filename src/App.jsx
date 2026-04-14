import { useState } from 'react';
import './App.css';
import Intro from './components/Intro';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Video from './components/Video';
import Footer from './components/Footer';

export default function App() {
  // Show main content by default so the app is visible immediately in the browser.
  // Intro can still call onDone to trigger animations or other behavior.
  const [showMain, setShowMain] = useState(true);

  return (
    <>
      {/* Intro splash — fixed on top, slides up on exit */}
      <Intro onDone={() => setShowMain(true)} />

      {/* Main site — slides in as intro leaves */}
      <div className={`main-site ${showMain ? 'main-site-visible' : ''}`}>
        <Nav />
        <Hero />
        <About />
  <Video />
        <Projects />
        <Footer />
      </div>
    </>
  );
}
