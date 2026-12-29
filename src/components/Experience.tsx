import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Download, Eye, Calendar, MapPin, Award, GraduationCap, Briefcase, ExternalLink } from 'lucide-react';
import { playSound } from '../utils/audio';

const Experience: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const experiences = [
    {
      type: 'work',
      title: 'Intern',
      company: 'Ricoz Innovations',
      link: 'https://innovation.ricoz.in/',
      location: 'India',
      period: 'Nov – Present',
      description: 'Worked as an Intern at Ricoz Innovations, contributing to modern web engineering, digital product development, and innovation workflows.',
      achievements: [
        '💻 Contributed to full-stack web and product development',
        '🚀 Collaborated on real-world engineering & innovation tasks',
        '🌐 Platform: https://innovation.ricoz.in/'
      ],
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      type: 'work',
      title: 'Full Stack & MERN Developer',
      company: 'Mahat Labs · Mobile App Hub',
      location: 'NEC Campus / India',
      period: '2024 - 2025',
      description: 'Completed a 28-day full-stack internship at Mahat Labs Pvt Ltd and learned MERN stack concepts while working on projects at Mobile Application Hub (2024 - 2025).',
      achievements: [
        '🏢 Mahat Labs: 28-day full-stack intern',
        '💻 Mobile App Hub (2024–2025): MERN stack & projects',
        '🔌 Built REST APIs, UI & cloud deployments'
      ],
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      type: 'achievement',
      title: 'Achievements & Recognition',
      company: 'Competitions & Publications',
      location: 'National Level',
      period: '2024 – Present',
      description: 'Recognized at national-level competitions and research forums for innovation in AI surveillance technology, embedded systems, and digital art tools.',
      achievements: [
        '🥇 Kaaval Hackathon Title Winner – Secured first place in this national security hackathon challenge.',
        '🏆 SIH 2025 Grand Finalist – Finalist participant in the prestigious Smart India Hackathon.',
        '📄 IEEE Paper Publisher – Published research paper detailing AI-driven autonomous surveillance models.',
        '📑 Patent Published – "Edge-Based Unified AI Agent for Autonomous Surveillance Behavior Analysis and Risk-Driven Response".'
      ],
      icon: <Award className="w-5 h-5" />,
    },
    {
      type: 'education',
      title: 'Bachelor of Computer Science Engineering',
      company: 'Nandha Engineering College',
      location: 'Erode',
      period: '2023 - 2027',
      description: 'Pursuing my Bachelor of Engineering in Computer Science at Nandha Engineering College, with a strong foundation in software development, web technologies, and innovative problem-solving.',
      achievements: [
        '🎓 Current CGPA: 8.04/10.0 in CSE Dept',
        '💡 Active in hackathons and developer groups',
        '🤖 Built MERN & deep learning edge systems'
      ],
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      type: 'schooling',
      title: 'Higher Secondary Education',
      company: 'M.M Matriculation Higher Secondary School',
      location: 'Patemanagaram',
      period: '2023',
      description: 'Completed my schooling at M.M Matriculation with an aggregate of 81%, laying a strong foundation for my academic and technical journey.',
      achievements: [
        '🎒 Completed class XII with an aggregate score of 81%',
        '➕ Strong foundational knowledge in sciences & mathematics',
        '👥 Developed discipline, teamwork, and problem-solving skills'
      ],
      icon: <GraduationCap className="w-5 h-5" />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'work':
        return 'cyber-cyan';
      case 'education':
        return 'cyber-violet';
      case 'schooling':
        return 'cyber-green';
      case 'achievement':
        return 'cyber-pink';
      default:
        return 'cyber-cyan';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'work':
        return 'Experience';
      case 'education':
        return 'Education';
      case 'schooling':
        return 'Schooling';
      case 'achievement':
        return 'Honors & Achievement';
      default:
        return 'Timeline';
    }
  };

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-cyber-bg-secondary/30 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cyber font-bold text-gradient-cyber mb-4">
              Experience & Achievements
            </h2>
            <p className="text-sm sm:text-xl text-cyber-text-muted max-w-3xl mx-auto">
              A journey of continuous learning, research milestones, and hackathon victories.
            </p>
            <div className="w-20 h-1 bg-cyber-cyan mx-auto mt-6 glow-cyan" />
          </motion.div>

          {/* Timeline Wrapper */}
          <div className="relative">
            {/* Center Line for Timeline */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-cyan via-cyber-violet to-cyber-pink" />

            <div className="space-y-8 sm:space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`relative flex items-start ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  } gap-4 sm:gap-8`}
                >
                  {/* Timeline Dot Indicator */}
                  <div
                    className="absolute left-1/2 transform -translate-x-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-cyber-bg border-2 border-current rounded-full z-10 mt-5 sm:mt-6"
                    style={{ color: `var(--${getTypeColor(exp.type)})` }}
                  >
                    <div className="absolute inset-1 rounded-full bg-current opacity-60 animate-ping" />
                  </div>

                  {/* Experience Card */}
                  <div className={`w-[45%] sm:w-5/12 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <motion.div
                      className={`card-cyber p-3 sm:p-6 rounded-xl space-y-2.5 sm:space-y-4 border ${
                        exp.type === 'achievement'
                          ? 'border-cyber-pink/60 shadow-[0_0_20px_rgba(255,0,255,0.15)] bg-cyber-pink/5'
                          : 'border-cyber-cyan/35'
                      }`}
                      whileHover={{ scale: 1.02, y: -4 }}
                      transition={{ duration: 0.2 }}
                      onMouseEnter={() => playSound('hover')}
                      onClick={() => playSound('click')}
                    >
                      {/* Type Badge */}
                      <div
                        className={`inline-flex items-center max-w-full overflow-hidden gap-1 sm:gap-1.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-xs font-cyber font-bold border ${
                          index % 2 === 0 ? 'ml-auto' : ''
                        }`}
                        style={{
                          color: `var(--${getTypeColor(exp.type)})`,
                          borderColor: `var(--${getTypeColor(exp.type)})`,
                          boxShadow: `0 0 10px rgba(var(--${getTypeColor(exp.type)}), 0.1)`
                        }}
                      >
                        <span className="shrink-0 [&>svg]:w-3 [&>svg]:h-3 sm:[&>svg]:w-4 sm:[&>svg]:h-4">
                          {exp.icon}
                        </span>
                        <span className="truncate sm:hidden">
                          {exp.type === 'achievement' ? 'HONORS' : getTypeLabel(exp.type).toUpperCase()}
                        </span>
                        <span className="hidden sm:inline truncate">
                          {getTypeLabel(exp.type).toUpperCase()}
                        </span>
                      </div>

                      {/* Header info */}
                      <div className="space-y-1">
                        <h3 className="text-xs sm:text-xl font-cyber font-bold text-cyber-text leading-snug">
                          {exp.title}
                        </h3>
                        <p
                          className="text-[11px] sm:text-lg font-semibold leading-snug"
                          style={{ color: `var(--${getTypeColor(exp.type)})` }}
                        >
                          {'link' in exp && exp.link ? (
                            <a
                              href={exp.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1 hover:underline ${
                                index % 2 === 0 ? 'flex-row-reverse sm:flex-row' : ''
                              }`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              {exp.company}
                              <ExternalLink size={14} className="shrink-0" />
                            </a>
                          ) : (
                            exp.company
                          )}
                        </p>
                        <div className={`flex flex-wrap gap-1.5 sm:gap-3 text-[10px] sm:text-sm text-cyber-text-muted ${
                          index % 2 === 0 ? 'justify-end' : 'justify-start'
                        }`}>
                          <span className="flex items-center gap-1 sm:gap-1.5">
                            <Calendar size={12} className="sm:w-[14px] sm:h-[14px] shrink-0" />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1 sm:gap-1.5">
                            <MapPin size={12} className="sm:w-[14px] sm:h-[14px] shrink-0" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Description (desktop/tablet only; mobile stays crisp with bullets) */}
                      <p className="hidden sm:block text-cyber-text-muted text-sm leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Bullet points styled as mini consoles */}
                      <div className="space-y-1.5 sm:space-y-2.5 pt-1 sm:pt-2">
                        {exp.achievements.map((achievement, achIndex) => {
                          // Separate emoji icon and string text
                          const emojiMatch = achievement.match(/^([\uD800-\uDBFF][\uDC00-\uDFFF]|\S+)/);
                          const emoji = emojiMatch ? emojiMatch[0] : '';
                          const text = emoji ? achievement.slice(emoji.length).trim() : achievement;
                          const urlMatch = text.match(/https?:\/\/\S+/);
                          const url = urlMatch ? urlMatch[0] : null;
                          const displayText = url
                            ? text.replace(url, url.replace(/^https?:\/\//, '').replace(/\/+$/, ''))
                            : text;

                          const pillClass = `p-1.5 sm:p-2.5 rounded-lg border text-[10px] sm:text-xs text-cyber-text-muted flex gap-1.5 sm:gap-3 text-left items-start ${
                            exp.type === 'achievement'
                              ? 'border-cyber-pink/20 bg-cyber-pink/5 hover:border-cyber-pink/40 hover:text-cyber-text'
                              : 'border-cyber-surface/60 hover:border-cyber-cyan/30 hover:text-cyber-text'
                          } transition-all duration-300`;

                          if (url) {
                            return (
                              <a
                                key={achIndex}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  playSound('click');
                                }}
                                className={`${pillClass} hover:text-cyber-cyan hover:border-cyber-cyan/50 cursor-pointer`}
                              >
                                <span className="text-xs sm:text-base select-none mt-0.5 shrink-0">{emoji}</span>
                                <span className="leading-snug sm:leading-normal flex-1 underline decoration-cyber-cyan/40 underline-offset-2">{displayText}</span>
                              </a>
                            );
                          }

                          return (
                            <div
                              key={achIndex}
                              className={pillClass}
                            >
                              <span className="text-xs sm:text-base select-none mt-0.5 shrink-0">{emoji}</span>
                              <span className="leading-snug sm:leading-normal flex-1 line-clamp-2 sm:line-clamp-none">{displayText}</span>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Resume View & Download Buttons */}
          <motion.div
            variants={itemVariants}
            className="text-center pt-8"
          >
            <div className="grid grid-cols-2 sm:flex sm:flex-row justify-center items-center gap-2.5 sm:gap-4 max-w-md sm:max-w-none mx-auto">
              <motion.a
                href="/projects/KISHORE_ABINASH_A_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound('success')}
                onMouseEnter={() => playSound('hover')}
                className="inline-flex items-center justify-center w-full sm:w-auto gap-1.5 sm:gap-3 px-3 sm:px-8 py-3 sm:py-4 border-2 border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan hover:text-cyber-bg rounded-lg font-cyber font-bold text-xs sm:text-lg whitespace-nowrap transition-all duration-300 shadow-[0_0_20px_rgba(0,255,255,0.15)]"
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 35px rgba(0, 255, 255, 0.6)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Eye size={16} className="sm:w-[22px] sm:h-[22px] shrink-0" />
                <span className="sm:hidden">VIEW RESUME</span>
                <span className="hidden sm:inline">VIEW FULL RESUME</span>
              </motion.a>

              <motion.a
                href="/projects/KISHORE_ABINASH_A_CV.pdf"
                download="KISHORE_ABINASH_A_CV.pdf"
                onClick={() => playSound('success')}
                onMouseEnter={() => playSound('hover')}
                className="inline-flex items-center justify-center w-full sm:w-auto gap-1.5 sm:gap-3 px-3 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyber-cyan to-cyber-violet text-cyber-bg rounded-lg font-cyber font-bold text-xs sm:text-lg whitespace-nowrap shadow-[0_0_20px_rgba(0,255,255,0.2)]"
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 35px rgba(0, 255, 255, 0.6)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={16} className="sm:w-[22px] sm:h-[22px] shrink-0" />
                <span className="sm:hidden">DOWNLOAD</span>
                <span className="hidden sm:inline">DOWNLOAD FULL RESUME</span>
              </motion.a>
            </div>
            <p className="text-cyber-text-muted mt-3 text-xs tracking-wide uppercase font-mono">
              Complete work history, credentials, and verification sheets
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;