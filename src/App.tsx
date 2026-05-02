/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Instagram, Youtube, Twitter, Facebook, ExternalLink, Globe, Users, Award, TrendingUp } from 'lucide-react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  flavor: string;
  color: string;
  accent: string;
}

// --- Icons ---
const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.8.12-.95.43-1.64 1.35-1.7 2.41-.02.4.02.8.15 1.18.2 1.05 1.14 1.9 2.21 1.91 1.39.02 2.62-1.03 2.73-2.4.01-.1-.01-.19-.01-.29-.01-3.71-.02-7.43-.01-11.15z" />
  </svg>
);

const MonsterClaw = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M7 3c0 4.5-1 9-1 13.5L8 21l2-4.5c0-4.5-1-9-1-13.5H7zm5-1.5c0 5-1 10-1 15L13 22l2-5.5c0-5.5-1-11-1-15h-2zm5 3c0 4-1 8-1 12l2 4.5 2-4c0-4-1-8.5-1-12.5h-2z" />
  </svg>
);

// --- Components ---

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleHover = () => setIsHovering(true);
    const handleUnhover = () => setIsHovering(false);

    window.addEventListener('mousemove', moveCursor);
    
    const interactiveElements = document.querySelectorAll('button, a, input');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleHover);
      el.addEventListener('mouseleave', handleUnhover);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleHover);
        el.removeEventListener('mouseleave', handleUnhover);
      });
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-4 h-4 bg-monster-green rounded-full pointer-events-none z-[100] mix-blend-difference"
      animate={{
        x: position.x - (isHovering ? 20 : 8),
        y: position.y - (isHovering ? 20 : 8),
        scale: isHovering ? 3 : 1,
        opacity: isHovering ? 0.5 : 1,
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.1 }}
    />
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'Athletes', href: '#athletes' },
    { name: 'Community', href: '#community' },
    { name: 'Store', href: '#' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[80] transition-all duration-300 ${isScrolled ? 'bg-monster-black/90 backdrop-blur-md border-b border-monster-green py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-display text-4xl tracking-tighter text-white hover:text-monster-green transition-colors">
          MONSTER
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="font-sans font-bold uppercase tracking-widest text-sm hover:text-monster-green transition-colors">
              {link.name}
            </a>
          ))}
          <button className="bg-monster-green text-black font-display text-xl px-8 py-2 hover:bg-white transition-all transform hover:-skew-x-12 active:scale-95 shadow-[0_0_15px_rgba(0,255,65,0.4)]">
            GET YOURS
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-monster-green" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-monster-black z-[90] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            <button className="absolute top-6 right-6 text-monster-green" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={40} />
            </button>
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-display text-6xl text-white hover:text-monster-green transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-monster-green text-black font-display text-3xl px-12 py-4 shadow-[0_0_20px_rgba(0,255,65,0.5)]">
              GET YOURS
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="hero" ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-monster-black">
      <div className="scanline top-0 animate-[scan_8s_linear_infinite]" />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(0,255,65,0.15)_0%,transparent_70%)]"
      />

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4"
        >
          <span className="font-sans font-bold uppercase tracking-[0.5em] text-monster-green text-sm md:text-base">
            EST. 2002 | CORONA CA
          </span>
        </motion.div>

        <h1 className="font-display text-[15vw] md:text-[10vw] leading-none mb-6 flex flex-wrap justify-center gap-x-6">
          {["UNLEASH", "THE"].map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + (i * 0.2), duration: 0.8 }}
            >
              {word}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="glitch-text text-monster-green inline-block"
          >
            BEAST
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="font-sans italic text-xl md:text-3xl uppercase tracking-widest text-white/80 mb-12"
        >
          Energy. Performance. No Limits.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
          <button className="w-full md:w-auto bg-monster-green text-black font-display text-2xl px-12 py-4 hover:bg-white transition-all transform hover:-skew-x-6 active:scale-95 shadow-[0_0_30px_rgba(0,255,65,0.4)]">
            FIND YOUR MONSTER
          </button>
          <button className="w-full md:w-auto border-2 border-white/30 text-white font-display text-2xl px-12 py-4 hover:bg-white hover:text-black transition-all transform hover:skew-x-6">
            WATCH THE FILM
          </button>
        </motion.div>
      </div>

      <motion.div 
        style={{ y }}
        className="absolute -bottom-20 md:-bottom-40 z-0 opacity-20 pointer-events-none"
      >
        <div className="w-[60vw] h-[80vh] bg-monster-green blur-[150px] rounded-full" />
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-3 bg-monster-green rounded-full" />
        </div>
      </div>
    </section>
  );
};

const ProductSection = () => {
  const products: Product[] = [
    { id: 1, name: "Original", flavor: "Energy", color: "bg-black", accent: "#00ff41" },
    { id: 2, name: "Ultra White", flavor: "Zero Sugar", color: "bg-white", accent: "#000000" },
    { id: 3, name: "Pipeline Punch", flavor: "Fruit Punch", color: "bg-[#ed6263]", accent: "#000000" },
    { id: 4, name: "Mango Loco", flavor: "Juice", color: "bg-[#ff9a00]", accent: "#000000" },
    { id: 5, name: "Lo-Carb", flavor: "Reduced Sugar", color: "bg-[#003399]", accent: "#00ff41" },
    { id: 6, name: "Reserve", flavor: "Watermelon", color: "bg-[#e50000]", accent: "#00ff41" },
  ];

  return (
    <section id="products" className="py-24 bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,rgba(255,255,255,0.02)_20px,rgba(255,255,255,0.02)_40px)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <span className="font-sans font-bold uppercase tracking-widest text-monster-green text-sm">THE LINEUP</span>
          <h2 className="font-display text-6xl md:text-8xl text-white mt-2">CHOOSE YOUR WEAPON</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -10 }}
              className="bg-monster-dark p-8 border-l-4 rounded-r-lg group relative overflow-hidden transition-colors hover:bg-monster-dark/80"
              style={{ borderLeftColor: product.accent }}
            >
              <div className="relative z-10">
                <h3 className="font-display text-4xl mb-1 group-hover:text-monster-green transition-colors">{product.name}</h3>
                <p className="font-sans italic text-white/50 uppercase tracking-widest mb-12">{product.flavor}</p>
                
                <div className="h-48 flex items-center justify-center mb-8 relative">
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-24 h-44 rounded-lg shadow-2xl relative ${product.color} overflow-hidden border border-white/10`}
                      style={{ filter: `drop-shadow(0 0 25px ${product.accent}66)` }}
                    >
                      {/* Can Texture/Highlights */}
                      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-white/10" />
                      
                      {/* Can Top Rim */}
                      <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-b from-white/20 to-transparent" />
                      
                      {/* The Logo */}
                      <div className="absolute inset-x-3 top-8 bottom-8 flex items-center justify-center text-monster-green">
                        <MonsterClaw 
                          className="w-full h-full drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" 
                        />
                      </div>

                      {/* Small Text Details */}
                      <div className="absolute bottom-3 left-0 w-full text-center">
                        <div className="text-[6px] font-bold tracking-tighter opacity-30 select-none uppercase" style={{ color: product.accent === '#000000' ? 'white' : 'black' }}>
                          ENERGY DRINK
                        </div>
                      </div>

                      {/* Side Reflections */}
                      <div className="absolute inset-y-0 left-1 w-1 bg-white/5 blur-[1px]" />
                      <div className="absolute inset-y-0 right-1 w-1 bg-black/10 blur-[1px]" />
                    </motion.div>
                  </div>

                <button 
                  className="w-full border py-3 font-display text-xl transition-all hover:bg-white hover:text-black group-active:scale-95"
                  style={{ borderColor: product.accent, color: 'white' }}
                >
                  EXPLORE
                </button>
              </div>
              
              {/* Background Glow */}
              <div 
                className="absolute -bottom-10 -right-10 w-32 h-32 blur-[60px] opacity-10 transition-opacity group-hover:opacity-30"
                style={{ backgroundColor: product.accent }}
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="font-display text-3xl text-monster-green border-b-2 border-monster-green pb-2 hover:text-white hover:border-white transition-all">
            SEE ALL PRODUCTS →
          </button>
        </div>
      </div>
    </section>
  );
};

const StatsBar = () => {
  const stats = [
    { value: "40+", label: "Countries Worldwide", icon: <Globe className="text-monster-green" /> },
    { value: "500+", label: "Athletes Sponsored", icon: <Users className="text-monster-green" /> },
    { value: "#1", label: "Energy Drink Brand Est. 2002", icon: <Award className="text-monster-green" /> },
    { value: "1B+", label: "Cans Sold Annually", icon: <TrendingUp className="text-monster-green" /> },
  ];

  return (
    <section id="stats" className="bg-black border-y-2 border-monster-green py-16 relative overflow-hidden">
      <div className="absolute top-0 w-full overflow-hidden whitespace-nowrap py-2 bg-monster-green/5 border-b border-monster-green/20">
        <div className="inline-block animate-[marquee_20s_linear_infinite] font-display text-xl tracking-widest text-white/20 px-4">
          MONSTER ENERGY · UNLEASH THE BEAST · NO LIMITS · STAY SAVAGE · MONSTER ENERGY · UNLEASH THE BEAST · NO LIMITS · STAY SAVAGE · 
        </div>
        <div className="inline-block animate-[marquee_20s_linear_infinite] font-display text-xl tracking-widest text-white/20 px-4">
          MONSTER ENERGY · UNLEASH THE BEAST · NO LIMITS · STAY SAVAGE · MONSTER ENERGY · UNLEASH THE BEAST · NO LIMITS · STAY SAVAGE · 
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12 mt-8">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="mb-4 transform group-hover:scale-125 transition-transform duration-300">
              {stat.icon}
            </div>
            <div className="font-display text-6xl md:text-7xl text-monster-green mb-2">{stat.value}</div>
            <div className="font-sans text-xs md:text-sm font-bold uppercase tracking-widest text-white/60">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const AthletesSection = () => {
  const athletes = [
    { name: "TRAVIS PASTRANA", sport: "Motorsport / Rally", accent: "bg-blue-600" },
    { name: "NYJAH HUSTON", sport: "Skateboarding", accent: "bg-purple-600" },
    { name: "VALENTINO ROSSI", sport: "MotoGP", accent: "bg-yellow-400" },
  ];

  return (
    <section id="athletes" className="py-24 bg-monster-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[40vw] text-white/5 pointer-events-none select-none">M</div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <span className="font-sans font-bold uppercase tracking-widest text-monster-green text-sm">THE ARMY</span>
          <h2 className="font-display text-6xl md:text-8xl text-white mt-2">POWERED BY THE BEST</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {athletes.map((athlete, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="group relative h-[600px] overflow-hidden bg-monster-dark border border-white/5"
            >
              <div className={`absolute inset-0 opacity-20 ${athlete.accent} transition-opacity group-hover:opacity-40`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              <div className="absolute inset-x-0 top-0 h-full w-full pointer-events-none overflow-hidden">
                <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-[1.5s] ease-out opacity-20">
                  {Array.from({ length: 40 }).map((_, j) => (
                    <div key={j} className="h-[2px] w-full bg-monster-green mb-1" />
                  ))}
                </div>
              </div>

              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="font-display text-4xl mb-1">{athlete.name}</h3>
                <p className="font-sans italic text-white/50 uppercase tracking-widest text-sm mb-6">{athlete.sport}</p>
                <div className="h-[2px] w-0 bg-monster-green group-hover:w-full transition-all duration-500" />
                <a href="#" className="inline-flex items-center gap-2 mt-4 text-monster-green font-display text-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  THEIR STORY <ArrowRight size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-10 py-4 border-2 border-monster-green text-monster-green font-display text-2xl hover:bg-monster-green hover:text-black transition-all">
            MEET THE FULL TEAM
          </button>
        </div>
      </div>
    </section>
  );
};

const CommunitySection = () => {
  return (
    <section id="community" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-sans font-bold uppercase tracking-widest text-monster-green text-sm">THE CULTURE</span>
            <h2 className="font-display text-8xl md:text-[10rem] text-white leading-none mt-4">LIVE IT.</h2>
          </div>
          <div className="text-right">
            <h3 className="font-display text-4xl text-white">@MONSTERENERGY</h3>
            <p className="font-display text-xl text-monster-green tracking-widest">FOLLOW THE CHAOS</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4 mb-20">
          {[1,2,1,2,1,1,2,1,1].map((span, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02, brightness: 1.2 }}
              className={`bg-monster-dark relative overflow-hidden group border border-white/5 ${span === 2 ? 'md:row-span-2' : ''} ${i === 2 ? 'md:col-span-2' : ''}`}
            >
              <div className="absolute inset-0 bg-[#1c1c1c] group-hover:bg-[#2a2a2a] transition-colors" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-monster-green opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-monster-green/10 backdrop-blur-sm">
                <span className="font-display text-3xl text-white">VIEW ↗</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="overflow-hidden bg-monster-dark py-4 whitespace-nowrap">
          <div className="inline-block animate-[marquee_30s_linear_infinite] font-sans font-bold italic text-monster-green text-2xl tracking-[0.2em] px-4">
            #MonsterEnergy #UnleashTheBeast #GetMonster #MonsterArmy #StaySavage #MonsterEnergy #UnleashTheBeast #GetMonster #MonsterArmy #StaySavage
          </div>
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setIsSubmitted(true);
  };

  return (
    <section id="newsletter" className="py-32 bg-[#080808] relative overflow-hidden text-center px-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-monster-green/5 blur-[120px] rounded-full animate-pulse" />
      
      <div className="max-w-xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
            >
              <h2 className="font-display text-7xl md:text-9xl text-white mb-4">JOIN THE ARMY</h2>
              <p className="font-sans text-lg text-white/50 mb-12">Early access. Exclusive drops. No filters. Just Monster.</p>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="email"
                  required
                  placeholder="YOUR EMAIL ADDRESS"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-monster-dark border border-white/10 px-6 py-4 text-white font-sans text-lg focus:outline-none focus:border-monster-green focus:ring-1 focus:ring-monster-green transition-all"
                />
                <label className="flex items-center gap-3 text-white/40 text-sm cursor-pointer mb-2">
                  <input type="checkbox" required className="accent-monster-green h-4 w-4" />
                  <span>I agree to unleash my inbox to Monster updates.</span>
                </label>
                <button 
                  type="submit"
                  className="w-full bg-monster-green text-black font-display text-3xl py-4 hover:bg-white hover:glitch-text transition-all active:scale-95 shadow-[0_0_20px_rgba(0,255,65,0.3)]"
                >
                  UNLEASH ACCESS
                </button>
              </form>
              <p className="mt-6 text-white/30 font-sans text-xs uppercase tracking-widest italic">We don't spam. We monster.</p>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-12"
            >
              <h2 className="font-display text-8xl text-monster-green mb-4">YOU'RE IN.</h2>
              <p className="font-display text-4xl text-white italic">STAY SAVAGE.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-monster-black border-t-2 border-monster-green pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <h2 className="font-display text-5xl text-monster-green mb-4 tracking-tighter">MONSTER</h2>
            <p className="font-sans italic text-white/40 uppercase tracking-widest mb-8">Unleash The Beast</p>
            <div className="flex gap-4">
              {[Instagram, Youtube, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 flex items-center justify-center border border-white/10 rounded hover:border-monster-green hover:text-monster-green transition-all">
                  <Icon size={20} />
                </a>
              ))}
              <a href="#" className="w-10 h-10 flex items-center justify-center border border-white/10 rounded hover:border-monster-green hover:text-monster-green transition-all">
                <TikTokIcon />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl mb-8">PRODUCTS</h3>
            <ul className="space-y-4 font-sans text-white/50 text-sm tracking-widest">
              {['Original', 'Ultra', 'Juice Monster', 'Hydro', 'Rehab', 'Reserve'].map((item) => (
                <li key={item}><a href="#" className="hover:text-monster-green transition-colors">{item.toUpperCase()}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl mb-8">COMPANY</h3>
            <ul className="space-y-4 font-sans text-white/50 text-sm tracking-widest">
              {['About', 'Athletes', 'Events', 'Press', 'Careers', 'Contact'].map((item) => (
                <li key={item}><a href="#" className="hover:text-monster-green transition-colors">{item.toUpperCase()}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl mb-8">STAY WIRED</h3>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="EMAIL" 
                className="bg-monster-dark border border-white/10 px-4 py-2 w-full focus:outline-none focus:border-monster-green" 
              />
              <button className="bg-monster-green text-black px-4 flex items-center justify-center">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-sans text-[10px] text-white/30 tracking-widest">
            © 2026 MONSTER ENERGY COMPANY. ALL RIGHTS RESERVED.
          </div>
          <div className="font-display text-xl text-monster-green tracking-[0.3em]">
            UNLEASH THE BEAST
          </div>
          <div className="flex gap-6 font-sans text-[10px] text-white/30 tracking-widest">
            <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS</a>
            <a href="#" className="hover:text-white transition-colors">COOKIES</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 500 && currentScrollY > lastScrollY) {
        setIsVisible(true);
      } else if (currentScrollY < 500 || currentScrollY < lastScrollY) {
        setIsVisible(false);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-0 left-0 w-full z-[70] md:hidden bg-monster-black border-t-2 border-monster-green p-4 flex justify-between items-center"
        >
          <span className="font-sans font-bold text-white text-sm">READY TO MONSTER?</span>
          <button className="bg-monster-green text-black font-display text-xl px-6 py-2 shadow-lg">
            FIND A STORE
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ToastNotification = () => {
  const [toast, setToast] = useState<{ name: string; location: string; product: string } | null>(null);

  const entries = [
    { name: "Jake", location: "Austin", product: "Ultra White" },
    { name: "Sarah", location: "Portland", product: "Mango Loco" },
    { name: "Mike", location: "Denver", product: "Original" },
    { name: "Alex", location: "Miami", product: "Pipeline Punch" },
    { name: "Leo", location: "San Diego", product: "Reserve" },
  ];

  useEffect(() => {
    const triggerToast = () => {
      const randomEntry = entries[Math.floor(Math.random() * entries.length)];
      setToast(randomEntry);
      setTimeout(() => setToast(null), 4000);
    };

    const interval = setInterval(triggerToast, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          className="fixed bottom-10 left-10 z-[60] hidden md:flex w-72 bg-monster-dark border-l-4 border-monster-green p-4 shadow-2xl items-center gap-4"
        >
          <div className="w-2 h-2 rounded-full bg-monster-green animate-pulse" />
          <p className="font-sans text-sm text-white">
            <span className="font-bold">{toast.name}</span> from {toast.location} just ordered <span className="text-monster-green">Monster {toast.product}</span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-monster-black text-white font-sans selection:bg-monster-green selection:text-black">
      <CustomCursor />
      <div className="noise-overlay" />
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-monster-green z-[100] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Brand Statement Section */}
        <section id="energy" className="py-32 flex items-center justify-center relative overflow-hidden bg-monster-black">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="font-display text-5xl md:text-8xl mb-8 leading-tight"
            >
              WE ARE <span className="text-monster-green">ENERGY</span>.
              THE FUEL FOR THE BOLD.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-sans text-lg md:text-2xl text-white/60 tracking-wider leading-relaxed"
            >
              Monster is more than an energy drink. It's a lifestyle in a can. 
              Built for those who live on the edge, athletes who defy gravity, 
              and the subculture that thrives in the noise. 
              No filters. No limits. Just raw performance.
            </motion.p>
          </div>
          
          {/* Background Detail */}
          <div className="absolute -left-20 top-0 w-96 h-96 bg-monster-green/5 blur-[100px] rounded-full" />
          <div className="absolute -right-20 bottom-0 w-96 h-96 bg-monster-green/5 blur-[100px] rounded-full" />
        </section>

        <ProductSection />
        <StatsBar />
        <AthletesSection />
        <CommunitySection />
        <Newsletter />
      </main>

      <Footer />
      <StickyCTA />
      <ToastNotification />
    </div>
  );
}
