import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, Zap, Brain, Globe, Shield, Activity, Flame } from 'lucide-react';
import { playSound } from '../utils/audio';

const Projects: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'AI & Machine Learning', 'Full-Stack & Mobile', 'IoT & Hardware'];

  const projects = [
    {
      id: 1,
      title: 'AI-Based Traffic Violation Detection & Police Verification System',
      description: 'Built a MERN-stack cross-platform system to detect and record real-time traffic violations. Integrated YOLO-based object detection model to identify violations like helmetless riding, phone usage, triple riding, stunt riding, smoking, and fire accidents.',
      image: '/projects/kaapaan.png',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'PyTorch'],
      demoUrl: 'https://kaapaan-frontend.vercel.app/',
      githubUrl: 'https://github.com/kishore2818/kaapaan-frontend-',
      icon: <Shield className="w-6 h-6" />,
      featured: true,
      category: 'AI & Machine Learning',
      badge: '🥇 Kaaval Hackathon Winner',
      badgeStyle: 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10 shadow-[0_0_10px_rgba(234,179,8,0.2)]',
    },
    {
      id: 2,
      title: 'SRI – AI & ML Enabled Video Analysis (SIH-2025)',
      description: 'Developed an AI/ML-enabled video analysis and interpretation system for real-time suspect tracking, weapon detection, and suspicious behavior analysis. Leveraged instance-level video summarization, pattern matching, and visual analytics to reduce large video feed processing time from 100% (1-hour footage) to ~33% (~20 minutes). Built on an agentic microservices architecture integrating 7+ AI/DL modules for scalable, low-latency intelligence.',
      image: '/projects/sri.png',
      tech: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'WebSockets', 'MERN'],
      demoUrl: 'https://sri-eta.vercel.app/',
      githubUrl: 'https://github.com/Naveenkumar7125/SRI-V1',
      icon: <Brain className="w-6 h-6" />,
      featured: true,
      category: 'AI & Machine Learning',
      badge: '🏆 SIH 2025 Grand Finalist',
      badgeStyle: 'border-cyan-500/50 text-cyber-cyan bg-cyber-cyan/10 shadow-[0_0_10px_rgba(0,255,255,0.2)]',
    },
    {
      id: 3,
      title: 'Shree – AI Agent for Temple & Pilgrimage Crowd Management',
      description: 'Developed an AI/ML-enabled video intelligence system for real-time suspect tracking, weapon detection, and suspicious behavior analysis across multi-camera feeds. Built a high-throughput summarization and visual analytics pipeline that reduced large video processing time from 100% (1-hour footage) to ~33% (~20 minutes). Architected an agentic microservices architecture integrating 7+ AI/DL modules for scalable, low-latency, real-time intelligence.',
      image: '/projects/shree.png',
      tech: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'Microservices', 'MERN'],
      demoUrl: 'https://kiosk-vert.vercel.app/',
      githubUrl: 'https://github.com/kishore2818/temple',
      icon: <Globe className="w-6 h-6" />,
      featured: false,
      category: 'AI & Machine Learning',
      badge: '🧠 Crowd Intelligence',
      badgeStyle: 'border-violet-500/50 text-cyber-violet bg-cyber-violet/10',
    },
    {
      id: 4,
      title: 'NEC-Bus Repair Tracking System',
      description: 'Built a real-time bus repair and maintenance tracking system for Nandha Engineering College. Enables staff to report, track, and resolve bus repair requests with live status updates, history logs, and admin dashboard for fleet management — reducing downtime and improving communication between drivers and the maintenance team.',
      image: '/projects/nec.png',
      tech: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
      demoUrl: '#',
      githubUrl: '#',
      demoAlert: '⚠️ Live demo not deployed yet.',
      githubAlert: '⚠️ Code has not been pushed to GitHub yet.',
      icon: <Zap className="w-6 h-6" />,
      featured: false,
      category: 'Full-Stack & Mobile',
      badge: '🛠️ Internal Utility',
      badgeStyle: 'border-gray-500/30 text-cyber-text-muted bg-cyber-surface/50',
    },
    {
      id: 5,
      title: 'Kolam App – Digital Kolam for Indian Women',
      description: 'Designed and developed a mobile-friendly app celebrating the traditional Indian art of Kolam. Allows users to create, customize, and share digital Kolam patterns inspired by South Indian culture. Features dot-grid based drawing tools, a pattern library, daily challenges, and a community sharing feed — making the centuries-old art form accessible and interactive for modern Indian women.',
      image: '/projects/kolam.png',
      tech: ['React Native', 'Node.js', 'MongoDB', 'Express.js'],
      demoUrl: 'https://black-squad-kolam.vercel.app/',
      githubUrl: 'https://github.com/kishore2818/black-squad-kolam',
      icon: <Globe className="w-6 h-6" />,
      featured: false,
      category: 'Full-Stack & Mobile',
      badge: '🎨 Culture & Art App',
      badgeStyle: 'border-pink-500/50 text-cyber-pink bg-cyber-pink/10 shadow-[0_0_10px_rgba(236,72,153,0.15)]',
    },
    {
      id: 6,
      title: 'SafeWave – IoT Anti-Drowning Wearable System',
      description: 'Designed SafeWave, a smart anti-drowning wearable band that continuously monitors motion, heart rate, depth, and body orientation using multi-sensor IoT technology. Automatically deploys a CO₂ flotation airbag upon detecting drowning patterns and sends GPS-based emergency alerts via GSM to rescue teams. Features a companion mobile app for real-time monitoring and rescue tracking.',
      image: '/projects/iot.png',
      tech: ['IoT', 'Arduino', 'GPS', 'GSM', 'React Native', 'Firebase'],
      demoUrl: '#',
      githubUrl: '#',
      demoAlert: '⚠️ Hardware project — live demo not available online.',
      githubAlert: '⚠️ Code has not been pushed to GitHub yet.',
      icon: <Activity className="w-6 h-6" />,
      featured: false,
      category: 'IoT & Hardware',
      badge: '🚨 Safety IoT Wearable',
      badgeStyle: 'border-emerald-500/50 text-cyber-green bg-cyber-green/10 shadow-[0_0_10px_rgba(16,185,129,0.2)]',
    },
    {
      id: 7,
      title: 'Early Wild Forest Fire Detection System',
      description: 'A cutting-edge early forest fire detection and alert system currently in active development. Integrates multi-sensor environmental edge nodes (temperature, humidity, smoke) paired with AI computer vision models scanning live drone and CCTV feeds. Automatically flags early-stage smoke and thermal anomalies to dispatch GPS alerts and prevent wildfire spread.',
      image: '/projects/forestfire.png',
      tech: ['IoT Sensors', 'AI / CV', 'React.js', 'Node.js', 'FastAPI', 'Firebase'],
      demoUrl: '#',
      githubUrl: '#',
      demoAlert: '⚠️ Hardware prototype and real-time dashboard are currently in the active development and field-testing stage.',
      githubAlert: '⚠️ Active development repository is currently private.',
      icon: <Flame className="w-6 h-6" />,
      featured: false,
      category: 'IoT & Hardware',
      badge: '🔥 Under Development',
      badgeStyle: 'border-orange-500/50 text-orange-400 bg-orange-500/10 shadow-[0_0_10px_rgba(249,115,22,0.15)]',
    },
    {
      id: 8,
      title: 'Production-Ready Client & Freelance Web Applications',
      description: 'Designed and deployed a suite of highly-optimized web applications tailored for real-world client operations. Includes Adler Contracts (an elegant, fast corporate company portfolio site to boost brand authority and scale lead acquisition) and Evan\'s Luxe Beauty (a premium full-stack B2B/B2C e-commerce platform featuring integrated shopping carts and automated inventory tracking for luxury beauty products), alongside a custom pre-booking checkout platform for a local boutique meat shop.',
      image: '/projects/clientapps.png',
      tech: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      demoUrl: '#',
      githubUrl: '#',
      demoAlert: '✨ Production-ready systems fully compiled and ready for client server deployment.',
      githubAlert: '⚠️ Client proprietary source code repository.',
      icon: <Globe className="w-6 h-6" />,
      featured: true,
      category: 'Full-Stack & Mobile',
      badge: '💼 Professional Deployments',
      badgeStyle: 'border-violet-500/60 text-cyber-violet bg-cyber-violet/10 shadow-[0_0_10px_rgba(139,92,246,0.15)]',
    },
  ];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={cardVariants} className="text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cyber font-bold text-gradient-cyber mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-cyber-text-muted max-w-3xl mx-auto">
              A showcase of innovative solutions that demonstrate my passion for
              cutting-edge technology and exceptional user experiences.
            </p>
            <div className="w-20 h-1 bg-cyber-violet mx-auto mt-6 glow-violet" />
          </motion.div>

          {/* Filtering Tabs */}
          <motion.div 
            variants={cardVariants}
            className="flex flex-wrap justify-center gap-3 pt-4"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => {
                  playSound('click');
                  setActiveCategory(category);
                }}
                onMouseEnter={() => playSound('hover')}
                className={`px-5 py-2.5 rounded-lg font-cyber text-xs sm:text-sm font-semibold border tracking-wider transition-all duration-300 ${
                  activeCategory === category
                    ? 'border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10 glow-cyan'
                    : 'border-cyber-surface text-cyber-text-muted hover:text-cyber-cyan hover:border-cyber-cyan/40 bg-black/40'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.toUpperCase()}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div 
            layout
            className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 pt-6"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                variants={cardVariants}
                className={`card-cyber rounded-xl overflow-hidden group flex flex-col h-full ${
                  project.featured ? 'col-span-2 lg:col-span-2' : ''
                }`}
                whileHover={{
                  scale: 1.01,
                  transition: { duration: 0.2 }
                }}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full ${
                      project.featured ? 'h-48 sm:h-72 lg:h-96' : 'h-32 sm:h-56'
                    } object-cover transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-transparent to-transparent opacity-70" />

                  {/* Project Icon */}
                  <div className="absolute top-4 right-4 p-2 bg-cyber-bg/85 backdrop-blur-sm rounded-lg border border-cyber-cyan/30">
                    <div className="text-cyber-cyan">
                      {project.icon}
                    </div>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-cyber-violet/20 backdrop-blur-sm rounded-full border border-cyber-violet">
                      <span className="text-cyber-violet text-xs font-cyber font-semibold tracking-wider">
                        FEATURED
                      </span>
                    </div>
                  )}

                  {/* Highlight Custom Badge */}
                  {project.badge && (
                    <div className={`absolute bottom-4 left-4 px-3.5 py-1 rounded border text-xs font-cyber font-bold tracking-wide ${project.badgeStyle}`}>
                      {project.badge}
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-3.5 sm:p-6 space-y-2.5 sm:space-y-4 flex flex-col flex-1 justify-between">
                  <div className="space-y-1.5 sm:space-y-3">
                    <h3 className="text-sm sm:text-lg lg:text-xl font-cyber font-bold text-cyber-text group-hover:text-cyber-cyan transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="hidden sm:block text-cyber-text-muted text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={tech}
                          className={`px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-xs font-medium bg-cyber-surface/50 text-cyber-cyan rounded-full border border-cyber-cyan/20 hover:border-cyber-cyan transition-colors ${
                            techIndex >= 3 ? 'hidden sm:inline-block' : ''
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
                      {project.demoAlert ? (
                        <motion.button
                          onClick={() => {
                            playSound('click');
                            alert(project.demoAlert);
                          }}
                          onMouseEnter={() => playSound('hover')}
                          className="flex-1 min-w-[88px] flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 bg-cyber-cyan text-cyber-bg rounded-lg font-semibold text-[11px] sm:text-sm whitespace-nowrap hover:bg-cyber-violet hover:text-cyber-text transition-all duration-300"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ExternalLink size={13} className="shrink-0" />
                          Live Demo
                        </motion.button>
                      ) : (
                        <motion.a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playSound('click')}
                          onMouseEnter={() => playSound('hover')}
                          className="flex-1 min-w-[88px] flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 bg-cyber-cyan text-cyber-bg rounded-lg font-semibold text-[11px] sm:text-sm whitespace-nowrap hover:bg-cyber-violet hover:text-cyber-text transition-all duration-300"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ExternalLink size={13} className="shrink-0" />
                          Live Demo
                        </motion.a>
                      )}

                      {project.githubAlert ? (
                        <motion.button
                          onClick={() => {
                            playSound('click');
                            alert(project.githubAlert);
                          }}
                          onMouseEnter={() => playSound('hover')}
                          className="flex-1 min-w-[72px] flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 border border-cyber-cyan/50 text-cyber-cyan rounded-lg font-semibold text-[11px] sm:text-sm whitespace-nowrap hover:bg-cyber-cyan hover:text-cyber-bg transition-all duration-300"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Github size={13} className="shrink-0" />
                          Code
                        </motion.button>
                      ) : (
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playSound('click')}
                          onMouseEnter={() => playSound('hover')}
                          className="flex-1 min-w-[72px] flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 border border-cyber-cyan/50 text-cyber-cyan rounded-lg font-semibold text-[11px] sm:text-sm whitespace-nowrap hover:bg-cyber-cyan hover:text-cyber-bg transition-all duration-300"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Github size={13} className="shrink-0" />
                          Code
                        </motion.a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* View More CTA */}
          <motion.div
            variants={cardVariants}
            className="text-center pt-8"
          >
            <motion.a
              href="https://github.com/kishore2818"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSound('click')}
              onMouseEnter={() => playSound('hover')}
              className="inline-flex items-center gap-2 px-8 py-3 border border-cyber-violet text-cyber-violet rounded-lg font-cyber font-semibold hover:bg-cyber-violet hover:text-cyber-bg transition-all duration-300"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 30px rgba(139, 92, 246, 0.6)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Github size={20} />
              View More on GitHub
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;