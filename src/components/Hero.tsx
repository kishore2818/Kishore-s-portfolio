import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowDown, Eye } from 'lucide-react';

const Hero: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    'Web & AI Developer',
    'Full-Stack Engineer',
    'Cloud Practitioner',
    'Digital Innovator',
    'Tech Enthusiast'
  ];

  useEffect(() => {
    const currentTitle = titles[currentIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, titles]);

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-12 sm:pt-24 lg:py-0 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto w-full flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center w-full">

          {/* Left: Text Content (below photo on mobile, left on desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 sm:space-y-6 lg:space-y-8 text-center lg:text-left order-2 lg:order-1 min-w-0 w-full"
          >
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-cyber-cyan text-base sm:text-lg font-cyber"
            >
              Hello, my name is
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-cyber font-bold text-gradient-cyber mb-2 sm:mb-4 whitespace-normal md:whitespace-nowrap"
            >
              Kishore Abinash
            </motion.h1>

            {/* Typing Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="min-h-[3.25rem] sm:min-h-[4rem] flex items-center lg:justify-start justify-center"
            >
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-cyber font-semibold text-cyber-text typing-cursor">
                {displayText}
              </h2>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-sm sm:text-lg lg:text-xl text-cyber-text-muted max-w-2xl mx-auto lg:mx-0 leading-relaxed line-clamp-2 sm:line-clamp-none"
            >
              I craft exceptional digital experiences through cutting-edge web technologies
              and artificial intelligence, turning complex problems into elegant solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 lg:justify-start justify-center items-center mt-6 sm:mt-10"
            >
              <motion.button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="button-cyber w-full max-w-xs sm:w-auto sm:max-w-none justify-center px-6 sm:px-8 py-3 rounded-lg font-semibold text-base sm:text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.button>

              <motion.a
                href="/projects/KISHORE_ABINASH_A_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full max-w-xs sm:w-auto sm:max-w-none gap-2 px-6 py-3 rounded-lg font-semibold text-base sm:text-lg border border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan hover:text-cyber-bg transition-all duration-300"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 255, 255, 0.6)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Eye size={20} />
                View Resume
              </motion.a>

              <motion.a
                href="/projects/KISHORE_ABINASH_A_CV.pdf"
                download="KISHORE_ABINASH_A_CV.pdf"
                className="flex items-center justify-center w-full max-w-xs sm:w-auto sm:max-w-none gap-2 px-6 py-3 rounded-lg font-semibold text-base sm:text-lg border border-cyber-violet text-cyber-violet hover:bg-cyber-violet hover:text-cyber-bg transition-all duration-300"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139, 92, 246, 0.6)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={20} />
                Download CV
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right: Profile Photo (first on mobile, right on desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center items-center order-1 lg:order-2"
            style={{ perspective: 1000 }}
          >
            <motion.div
              className="relative group"
              whileHover={{ scale: 1.03, rotateY: 5, rotateX: -3 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              {/* Animated neon gradient border glow */}
              <motion.div
                className="absolute -inset-[3px] rounded-2xl opacity-90 group-hover:opacity-100 transition-opacity"
                style={{
                  background: 'linear-gradient(135deg, #00ffff, #8b5cf6, #ec4899, #00ffff)',
                  backgroundSize: '250% 250%',
                }}
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              />

              {/* Pulsing outer cyber aura */}
              <motion.div
                className="absolute -inset-2 rounded-3xl pointer-events-none"
                animate={{
                  boxShadow: [
                    '0 0 30px rgba(0,255,255,0.35), 0 0 60px rgba(139,92,246,0.2)',
                    '0 0 45px rgba(236,72,153,0.45), 0 0 85px rgba(0,255,255,0.3)',
                    '0 0 30px rgba(0,255,255,0.35), 0 0 60px rgba(139,92,246,0.2)',
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Animated HUD corner targeting brackets */}
              <motion.span
                className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-cyber-cyan rounded-tl-md z-20 pointer-events-none"
                animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.08, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.span
                className="absolute -top-2 -right-2 w-5 h-5 border-t-2 border-r-2 border-cyber-pink rounded-tr-md z-20 pointer-events-none"
                animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.08, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              />
              <motion.span
                className="absolute -bottom-2 -left-2 w-5 h-5 border-b-2 border-l-2 border-cyber-violet rounded-bl-md z-20 pointer-events-none"
                animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.08, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              />
              <motion.span
                className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-cyber-cyan rounded-br-md z-20 pointer-events-none"
                animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.08, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              />

              {/* Photo container - full portrait 1004x1567 */}
              <div
                className="relative w-52 sm:w-64 md:w-72 lg:w-80 rounded-2xl overflow-hidden bg-cyber-surface"
                style={{
                  aspectRatio: '1004 / 1567',
                }}
              >
                <img
                  src="/projects/profile.jpg"
                  alt="Kishore Abinash"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#0d1117,#1a0533);color:#00ffff;font-family:monospace;gap:8px;">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#00ffff" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                        <span style="font-size:12px;opacity:0.6;">Add profile.jpg to public/</span>
                      </div>`;
                    }
                  }}
                />

                {/* Holographic scanner beam */}
                <motion.div
                  className="absolute inset-x-0 h-12 pointer-events-none z-10"
                  style={{
                    background: 'linear-gradient(180deg, transparent, rgba(0, 255, 255, 0.22), transparent)',
                    borderBottom: '1px solid rgba(0, 255, 255, 0.45)',
                  }}
                  animate={{ top: ['-15%', '110%'] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.5 }}
                />

                {/* Bottom cyber HUD badge */}
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-cyber-bg/90 via-cyber-bg/50 to-transparent z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyber-bg/80 border border-cyber-cyan/40 backdrop-blur-sm">
                    <motion.span
                      className="w-2 h-2 rounded-full bg-emerald-400"
                      animate={{ opacity: [1, 0.3, 1], scale: [1, 1.25, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      style={{ boxShadow: '0 0 8px #34d399' }}
                    />
                    <span className="text-[11px] font-mono text-cyber-cyan tracking-wider">ONLINE</span>
                  </div>
                  <span className="text-[11px] font-cyber text-cyber-text/90 tracking-widest bg-cyber-bg/70 px-2.5 py-1 rounded-full border border-cyber-violet/40 backdrop-blur-sm">
                    AI // DEV
                  </span>
                </div>
              </div>

              {/* Floating orb decorations */}
              <motion.div
                className="absolute -top-3 -right-3 w-5 h-5 bg-cyber-cyan rounded-full z-20"
                style={{ boxShadow: '0 0 12px #00ffff' }}
                animate={{ y: [0, -12, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute -bottom-3 -left-3 w-4 h-4 bg-cyber-violet rounded-full z-20"
                style={{ boxShadow: '0 0 10px #8b5cf6' }}
                animate={{ y: [0, 14, 0], scale: [1, 0.8, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              />
              <motion.div
                className="absolute top-1/2 -left-6 w-3 h-3 bg-cyber-pink rounded-full z-20"
                style={{ boxShadow: '0 0 8px #ec4899' }}
                animate={{ x: [0, -10, 0], scale: [1, 1.3, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              />
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
      >
        <motion.button
          onClick={scrollToAbout}
          className="text-cyber-cyan hover:text-cyber-violet transition-colors p-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          whileHover={{ scale: 1.2 }}
        >
          <ArrowDown size={24} />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;