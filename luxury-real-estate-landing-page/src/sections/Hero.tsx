import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { Play } from 'lucide-react';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title span', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'power4.out',
      });
      
      gsap.from('.hero-sub', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 1,
        ease: 'power3.out',
      });

      gsap.from('.hero-btn', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-luxury-black">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 z-10 opacity-60"
          style={{
            background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(212, 175, 55, 0.15) 0%, rgba(5, 5, 5, 0.8) 50%, rgba(5, 5, 5, 1) 100%)`
          }}
        />
        <img
          src="/hero-luxury.jpg"
          alt="Luxury Mansion"
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <h1 className="hero-title text-5xl md:text-8xl lg:text-9xl font-serif text-luxury-white leading-tight overflow-hidden py-4">
          <span className="block italic">Where</span>
          <span className="block luxury-text-gradient">Extraordinary</span>
          <span className="block">Living Begins.</span>
        </h1>
        
        <p className="hero-sub text-lg md:text-xl text-luxury-white/70 max-w-2xl mx-auto mt-8 mb-12 font-light tracking-wide">
          Discover luxury residences designed for those who expect nothing less than perfection.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="hero-btn group relative px-8 py-4 bg-luxury-gold text-luxury-black text-sm font-semibold tracking-widest uppercase overflow-hidden transition-all duration-300 hover:bg-luxury-white">
            <span className="relative z-10">Explore Collection</span>
          </button>
          
          <button className="hero-btn group px-8 py-4 border border-luxury-white/30 text-luxury-white text-sm font-semibold tracking-widest uppercase hover:bg-luxury-white hover:text-luxury-black transition-all duration-300 flex items-center gap-2">
            <Play size={16} fill="currentColor" />
            Watch Brand Film
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16 pt-16 border-t border-white/10 hero-sub">
          <div>
            <p className="text-3xl md:text-4xl font-serif text-luxury-gold">500+</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/50 mt-2">Luxury Properties</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-serif text-luxury-gold">98%</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/50 mt-2">Client Satisfaction</p>
          </div>
          <div className="hidden md:block">
            <p className="text-3xl md:text-4xl font-serif text-luxury-gold">20+</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-white/50 mt-2">Years Experience</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-white/40 rotate-90 mb-8 origin-left">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-luxury-gold to-transparent" />
      </motion.div>
    </section>
  );
};
