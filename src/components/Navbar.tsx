import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Volume2, VolumeX } from 'lucide-react';
import { playSound } from '../utils/audio';

interface NavbarProps {
  onOpenTerminal: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(() => {
    return localStorage.getItem('cyber_audio') === 'true';
  });

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    const nextState = !isAudioEnabled;
    setIsAudioEnabled(nextState);
    localStorage.setItem('cyber_audio', nextState ? 'true' : 'false');
    if (nextState) {
      setTimeout(() => playSound('success'), 100);
    }
  };

  const scrollToSection = (href: string) => {
    const wasMobileOpen = isMobileMenuOpen;
    setIsMobileMenuOpen(false);

    const performScroll = () => {
      const element = document.querySelector(href);
      if (element) {
        const navOffset = 64;
        const top = element.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    };

    if (wasMobileOpen) {
      window.setTimeout(performScroll, 150);
    } else {
      performScroll();
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'backdrop-cyber border-b border-cyber-cyan/30' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => {
              playSound('click');
              scrollToSection('#home');
            }}
          >
            <span className="text-xl font-cyber font-bold text-gradient-cyber tracking-wider relative group">
              &lt;KISHORE.DEV /&gt;
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyber-pink transition-all duration-300 group-hover:w-full glow-pink" />
            </span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-baseline space-x-8">
              {navItems.map((item) => (
                <motion.button
                  key={item.name}
                  onClick={() => {
                    playSound('click');
                    scrollToSection(item.href);
                  }}
                  onMouseEnter={() => playSound('hover')}
                  className="px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-cyber-cyan relative group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyber-cyan transition-all duration-300 group-hover:w-full glow-cyan" />
                </motion.button>
              ))}
            </div>

            {/* Audio Toggle */}
            <motion.button
              onClick={toggleAudio}
              className={`p-2 rounded-lg border transition-all duration-300 ${
                isAudioEnabled 
                  ? 'border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10 glow-cyan' 
                  : 'border-cyber-surface text-cyber-text-muted hover:text-cyber-text hover:border-cyber-text-muted/60'
              }`}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              title={isAudioEnabled ? "Mute interface audio feedback" : "Unmute interface audio feedback"}
            >
              {isAudioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </motion.button>

            {/* Terminal Trigger */}
            <motion.button
              onClick={() => {
                playSound('click');
                onOpenTerminal();
              }}
              className="flex items-center gap-1.5 px-4 py-2 border border-cyber-cyan text-cyber-cyan rounded-lg font-cyber font-semibold text-xs tracking-wider hover:bg-cyber-cyan hover:text-cyber-bg transition-all duration-300"
              whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0, 255, 255, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              title="Open Command Console"
            >
              <Terminal size={14} />
              TERMINAL
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <motion.button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              onClick={() => {
                playSound('click');
                setIsMobileMenuOpen((prev) => !prev);
              }}
              className="inline-flex items-center justify-center p-2 rounded-md text-cyber-text hover:text-cyber-cyan transition-colors touch-manipulation"
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden backdrop-cyber border-t border-cyber-cyan/30 bg-cyber-bg/95 shadow-lg"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    playSound('click');
                    scrollToSection(item.href);
                  }}
                  className="block px-3 py-2.5 text-base font-medium text-cyber-text hover:text-cyber-cyan hover:bg-cyber-cyan/10 rounded-lg transition-colors w-full text-left touch-manipulation"
                >
                  {item.name}
                </button>
              ))}

              {/* Mobile Terminal & Audio toggle */}
              <div className="flex gap-4 px-3 py-3 border-t border-cyber-surface/50 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setIsMobileMenuOpen(false);
                    onOpenTerminal();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-cyber-cyan text-cyber-cyan rounded-lg font-cyber text-sm font-semibold hover:bg-cyber-cyan/10 touch-manipulation"
                >
                  <Terminal size={16} />
                  Terminal
                </button>

                <button
                  type="button"
                  aria-label={isAudioEnabled ? 'Mute audio' : 'Unmute audio'}
                  onClick={toggleAudio}
                  className={`px-4 py-2.5 border rounded-lg flex items-center justify-center touch-manipulation ${
                    isAudioEnabled 
                      ? 'border-cyber-cyan text-cyber-cyan' 
                      : 'border-cyber-text-muted text-cyber-text-muted'
                  }`}
                >
                  {isAudioEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;