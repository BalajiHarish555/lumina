import { useEffect } from 'react';
import { SmoothScroll } from './components/SmoothScroll';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Properties } from './sections/Properties';
import { Stats } from './sections/Stats';
import { Services } from './sections/Services';
import { WhyLumina } from './sections/WhyLumina';
import { Lifestyle } from './sections/Lifestyle';
import { Testimonials } from './sections/Testimonials';
import { Booking } from './sections/Booking';
import { Footer } from './sections/Footer';

function App() {
  useEffect(() => {
    // Reveal animations on scroll
    const observerOptions = {
      root: null,
      threshold: 0.1,
      rootMargin: '0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <SmoothScroll>
      <div className="bg-luxury-black text-luxury-white min-h-screen selection:bg-luxury-gold selection:text-luxury-black">
        <div className="noise-overlay" />
        <CustomCursor />
        <Preloader />
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Stats />
          <Properties />
          <WhyLumina />
          <Services />
          <Lifestyle />
          <Testimonials />
          <Booking />
        </main>
        
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;
