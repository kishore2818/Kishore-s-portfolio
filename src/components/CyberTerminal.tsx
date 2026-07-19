import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal, ArrowRight } from 'lucide-react';
import { playSound } from '../utils/audio';

interface CyberTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistory {
  command: string;
  output: string | React.ReactNode;
}

const CyberTerminal: React.FC<CyberTerminalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'system-init',
      output: (
        <div className="space-y-1 text-cyber-cyan/90 font-mono">
          <p>=== KISHORE ABINASH TERMINAL CORE v2.5.0 ===</p>
          <p>Type <span className="text-cyber-pink font-bold">help</span> to view available system commands.</p>
          <p>-------------------------------------------</p>
        </div>
      ),
    },
  ]);
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement>(null);

  // Scroll to bottom on updates
  useEffect(() => {
    if (isOpen) {
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [history, isOpen]);

  // Focus input on terminal area click
  const focusInput = () => {
    inputRef.current?.focus();
  };

  // Matrix digital rain canvas effect
  useEffect(() => {
    if (!isMatrixActive) return;

    const canvas = matrixCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const columns = Math.floor(width / 20);
    const yPositions = Array(columns).fill(0);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#00ff41'; // Hacker Green
      ctx.font = '15px monospace';

      for (let i = 0; i < yPositions.length; i++) {
        const char = String.fromCharCode(33 + Math.random() * 93);
        const x = i * 20;
        const y = yPositions[i];

        ctx.fillText(char, x, y);

        if (y > 100 + Math.random() * 10000) {
          yPositions[i] = 0;
        } else {
          yPositions[i] += 20;
        }
      }
    };

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const handleStop = () => {
      setIsMatrixActive(false);
    };

    canvas.addEventListener('click', handleStop);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
      canvas?.removeEventListener('click', handleStop);
    };
  }, [isMatrixActive]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    playSound('click');

    let response: React.ReactNode = '';

    switch (cmd) {
      case 'help':
        response = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-cyber-text-muted font-mono py-1">
            <p><span className="text-cyber-cyan font-bold">about</span> - Background & bio summary</p>
            <p><span className="text-cyber-cyan font-bold">skills</span> - Technical arsenal</p>
            <p><span className="text-cyber-cyan font-bold">projects</span> - Summary of key developments</p>
            <p><span className="text-cyber-cyan font-bold">patent</span> - Surveillance AI Patent details</p>
            <p><span className="text-cyber-cyan font-bold">achievements</span> - Hackathons & publication details</p>
            <p><span className="text-cyber-cyan font-bold">contact</span> - Contact URLs and details</p>
            <p><span className="text-cyber-pink font-bold">sudo hack</span> - Run high-security matrix script</p>
            <p><span className="text-cyber-cyan font-bold">clear</span> - Clear history logs</p>
            <p><span className="text-cyber-cyan font-bold">exit</span> - Close terminal overlay</p>
          </div>
        );
        break;

      case 'about':
        response = (
          <div className="space-y-2 text-cyber-text-muted font-mono">
            <p className="text-cyber-cyan font-bold">Kishore Abinash - B.E. Computer Science Engineer</p>
            <p>I build robust, full-stack MERN web architectures and custom deep learning (YOLO/Computer Vision) models. Passionate about solving real-world challenges through intelligent systems, Edge AI, and microservices.</p>
          </div>
        );
        break;

      case 'skills':
        response = (
          <div className="space-y-1 text-cyber-text-muted font-mono">
            <p><strong className="text-cyber-cyan">Frontend:</strong> React, TypeScript, Next.js, Tailwind CSS, HTML5</p>
            <p><strong className="text-cyber-cyan">Backend:</strong> Node.js, Express, Python, PostgreSQL, MongoDB, Spring Boot</p>
            <p><strong className="text-cyber-cyan">AI / ML:</strong> PyTorch, OpenCV, Computer Vision, YOLO, LangChain</p>
            <p><strong className="text-cyber-cyan">Developer Tools:</strong> Git, Docker, Maven, Firebase, AWS/Cloud</p>
          </div>
        );
        break;

      case 'projects':
        response = (
          <div className="space-y-2 text-cyber-text-muted font-mono">
            <p>1. <span className="text-cyber-cyan font-bold">Kaapaan</span> - YOLO-based real-time Traffic Violation Detection system (MERN).</p>
            <p>2. <span className="text-cyber-cyan font-bold">SRI Video Analysis</span> - SIH 2025 Grand Finalist AI Suspect Tracking Microservices.</p>
            <p>3. <span className="text-cyber-cyan font-bold">Shree</span> - AI Temple Pilgrimage Crowd & Flow Management Agent.</p>
            <p>4. <span className="text-cyber-cyan font-bold">SafeWave</span> - IoT Anti-Drowning Airbag Wearable & GPS Alert Bands.</p>
            <p>Type <span className="text-cyber-pink">patent</span> to view autonomous surveillance patent details.</p>
          </div>
        );
        break;

      case 'patent':
        response = (
          <div className="space-y-2 text-cyber-text-muted font-mono border-l-2 border-cyber-pink pl-4 py-1">
            <p className="text-cyber-pink font-bold">PUBLISHED PATENT #2024410XXXXX</p>
            <p className="font-semibold">"Edge-Based Unified AI Agent for Autonomous Surveillance Behavior Analysis and Risk-Driven Response"</p>
            <p className="text-sm">Architects an intelligent localized surveillance cluster connecting edge computer vision nodes (YOLO/PyTorch) to automatically flag anomaly activities (weapons, fire, falls) and fire immediate GPS notifications.</p>
          </div>
        );
        break;

      case 'achievements':
        response = (
          <div className="space-y-2 text-cyber-text-muted font-mono">
            <p>🏆 <strong className="text-cyber-cyan">Kaaval Hackathon Title Winner</strong> - First Place in national-level security hackathon.</p>
            <p>🏆 <strong className="text-cyber-cyan">SIH 2025 Grand Finalist</strong> - Smart India Hackathon finalist for suspect analysis.</p>
            <p>🏆 <strong className="text-cyber-cyan">PAALS 2026 Finalist</strong> - Finalist recognition for smart digital solutions.</p>
            <p>📄 <strong className="text-cyber-cyan">IEEE Paper Published</strong> - Published research on AI behavior tracking algorithms.</p>
          </div>
        );
        break;

      case 'contact':
        response = (
          <div className="space-y-1 text-cyber-text-muted font-mono">
            <p>Email: <a href="mailto:kishoreabinash2005@gmail.com" className="text-cyber-cyan underline hover:text-cyber-pink">kishoreabinash2005@gmail.com</a></p>
            <p>LinkedIn: <a href="https://www.linkedin.com/in/kishore-abinash-a-962516274/" target="_blank" rel="noopener noreferrer" className="text-cyber-cyan underline hover:text-cyber-pink">/in/kishore-abinash-a</a></p>
            <p>GitHub: <a href="https://github.com/kishore2818" target="_blank" rel="noopener noreferrer" className="text-cyber-cyan underline hover:text-cyber-pink">github.com/kishore2818</a></p>
          </div>
        );
        break;

      case 'sudo hack':
        setIsMatrixActive(true);
        response = (
          <div className="text-cyber-green font-mono font-bold animate-pulse">
            CRITICAL HACK SCRIPT LOADED. SYSTEM BYPASSED. CLICK ANYWHERE TO TERMINATE MATRIX RAIN.
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
        onClose();
        setInput('');
        return;

      default:
        response = `Command not found: "${cmd}". Type "help" for a list of system queries.`;
    }

    setHistory((prev) => [...prev, { command: input, output: response }]);
    setInput('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    playSound('terminal');
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={onClose}
          >
            {/* Terminal Window */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-3xl h-[80vh] max-h-[480px] bg-black/95 border border-cyber-cyan rounded-lg flex flex-col overflow-hidden shadow-[0_0_30px_rgba(0,255,255,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between px-4 py-2 bg-cyber-surface/40 border-b border-cyber-cyan/30">
                <div className="flex items-center gap-2 text-cyber-cyan">
                  <Terminal size={18} />
                  <span className="font-mono text-sm font-semibold tracking-wider">KISHORE@SYS_SHELL</span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 rounded hover:bg-red-500/20 text-cyber-text-muted hover:text-red-400 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Terminal Logs View */}
              <div
                className="flex-1 p-6 overflow-y-auto font-mono text-sm text-cyber-text space-y-4 cursor-text"
                onClick={focusInput}
              >
                {history.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    {item.command !== 'system-init' && (
                      <div className="flex items-center gap-2 text-cyber-violet">
                        <ArrowRight size={14} />
                        <span>
                          <span className="hidden sm:inline">guest@kishore-dev:~$</span>
                          <span className="inline sm:hidden">$</span> {item.command}
                        </span>
                      </div>
                    )}
                    <div className="pl-4">{item.output}</div>
                  </div>
                ))}
                <div ref={terminalEndRef} />
              </div>

              {/* Terminal Command Input Form */}
              <form
                onSubmit={handleCommandSubmit}
                className="px-6 py-3 border-t border-cyber-cyan/30 bg-black/50 flex items-center gap-2"
              >
                <span className="font-mono text-cyber-cyan font-semibold">
                  <span className="hidden sm:inline">guest@kishore-dev:~$</span>
                  <span className="inline sm:hidden">$</span>
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={handleInputChange}
                  placeholder='Enter command (e.g., "help", "skills")...'
                  className="flex-1 bg-transparent border-none outline-none font-mono text-cyber-text placeholder-cyber-text-muted/40"
                  autoFocus
                />
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full screen matrix rain rain overlay */}
      {isMatrixActive && (
        <canvas
          ref={matrixCanvasRef}
          className="fixed inset-0 z-[60] w-full h-full cursor-pointer bg-black"
          title="Click to terminate system override"
        />
      )}
    </>
  );
};

export default CyberTerminal;
