import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Linkedin, Github, ExternalLink, Send, CheckCircle, MapPin, Phone } from 'lucide-react';
import { playSound } from '../utils/audio';

// WhatsApp recipient number (country code + number, no +/spaces)
const WHATSAPP_NUMBER = '919597277150';

const Contact: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const socialLinks = [
    {
      name: 'Email',
      icon: <Mail className="w-6 h-6" />,
      href: 'mailto:kishoreabinash2005@gmail.com',
      label: 'kishoreabinash2005@gmail.com',
      color: 'text-cyber-cyan border-cyber-cyan/30 hover:border-cyber-cyan shadow-[0_0_10px_rgba(0,255,255,0.05)]',
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-6 h-6" />,
      href: 'https://www.linkedin.com/in/kishore-abinash-a-962516274/',
      label: '/in/kishore-abinash-a',
      color: 'text-cyber-violet border-cyber-violet/30 hover:border-cyber-violet shadow-[0_0_10px_rgba(139,92,246,0.05)]',
    },
    {
      name: 'GitHub',
      icon: <Github className="w-6 h-6" />,
      href: 'https://github.com/kishore2818',
      label: '@kishore2818',
      color: 'text-cyber-green border-cyber-green/30 hover:border-cyber-green shadow-[0_0_10px_rgba(0,255,65,0.05)]',
    },
  ];

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5 text-cyber-cyan" />,
      label: 'Email',
      value: 'kishoreabinash2005@gmail.com',
    },
    {
      icon: <Phone className="w-5 h-5 text-cyber-violet" />,
      label: 'Phone',
      value: '+91 9597277150',
    },
    {
      icon: <MapPin className="w-5 h-5 text-cyber-pink" />,
      label: 'Location',
      value: 'Tuticorin, Tamil Nadu, India - 628601',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      const text = `Hi Kishore, I'm ${formData.name} (${formData.email})\n*Subject:* ${formData.subject}\n\n${formData.message}`;
      const encodedText = encodeURIComponent(text);
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
      
      playSound('success');
      window.open(whatsappUrl, '_blank');
      
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setErrorMsg('❌ Failed to launch WhatsApp connection. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Soft sound effect as they type
    playSound('terminal');
  };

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
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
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
              Let's Build Something Amazing
            </h2>
            <p className="text-xl text-cyber-text-muted max-w-3xl mx-auto">
              Ready to bring your ideas to life? I'm always excited to collaborate
              on innovative projects and discuss new opportunities.
            </p>
            <div className="w-20 h-1 bg-cyber-violet mx-auto mt-6 glow-violet" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Details & Social Links */}
            <motion.div variants={itemVariants} className="space-y-8 min-w-0 w-full">
              <div>
                <h3 className="text-2xl font-cyber font-bold text-cyber-cyan mb-6">
                  Get In Touch
                </h3>
                <p className="text-cyber-text-muted leading-relaxed mb-8">
                  Whether you have a project in mind, want to discuss research collaborations,
                  or simply want to connect, feel free to send a message. Let's create
                  something extraordinary together.
                </p>
              </div>

              {/* Information Rows */}
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <motion.div
                    key={info.label}
                    variants={itemVariants}
                    className="flex items-center gap-4 p-4 card-cyber rounded-lg border border-cyber-cyan/20"
                    whileHover={{ scale: 1.02 }}
                    onMouseEnter={() => playSound('hover')}
                  >
                    <div className="p-2.5 bg-cyber-surface/60 rounded-md border border-cyber-surface shrink-0">
                      {info.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-cyber-text-muted font-mono uppercase tracking-wider">
                        {info.label}
                      </p>
                      <p className="text-cyber-text font-medium break-words text-sm sm:text-base">
                        {info.value}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Channels */}
              <div className="space-y-4 pt-4">
                <h4 className="text-lg font-cyber font-semibold text-cyber-violet uppercase tracking-wide">
                  Connect With Me
                </h4>
                <div className="grid gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 p-4 card-cyber rounded-lg group border ${social.color}`}
                      variants={itemVariants}
                      whileHover={{ scale: 1.02, x: 8 }}
                      onClick={() => playSound('click')}
                      onMouseEnter={() => playSound('hover')}
                    >
                      <div className="text-current transition-colors shrink-0">
                        {social.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-cyber-text group-hover:text-cyber-cyan transition-colors truncate">
                          {social.name}
                        </p>
                        <p className="text-xs text-cyber-text-muted font-mono truncate">
                          {social.label}
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-cyber-text-muted group-hover:text-cyber-cyan transition-colors shrink-0" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Direct Form */}
            <motion.div variants={itemVariants} className="space-y-6 min-w-0 w-full">
              <h3 className="text-2xl font-cyber font-bold text-cyber-violet">
                Send a Message
              </h3>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center p-8 card-cyber rounded-lg border border-cyber-green/50 shadow-[0_0_20px_rgba(0,255,65,0.1)] bg-cyber-green/5"
                >
                  <CheckCircle className="w-16 h-16 text-cyber-green mx-auto mb-4 animate-bounce" />
                  <h4 className="text-xl font-cyber font-bold text-cyber-green mb-2">
                    Message Compiled!
                  </h4>
                  <p className="text-cyber-text-muted text-sm font-mono">
                    Pre-filled chat terminal launched in WhatsApp. Hit send to instantly transmit!
                  </p>
                  <motion.button
                    onClick={() => {
                      playSound('click');
                      setIsSubmitted(false);
                    }}
                    className="mt-6 text-xs font-cyber tracking-wider border border-cyber-cyan text-cyber-cyan px-6 py-2.5 rounded hover:bg-cyber-cyan hover:text-cyber-bg transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    SEND ANOTHER QUERY
                  </motion.button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono font-semibold text-cyber-cyan mb-2 uppercase tracking-wider">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-cyber-surface border border-cyber-cyan/20 rounded-lg text-cyber-text placeholder-cyber-text-muted/30 focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan/50 focus:outline-none transition-all duration-300 font-mono text-sm"
                        placeholder="Your name"
                        onMouseEnter={() => playSound('hover')}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-mono font-semibold text-cyber-cyan mb-2 uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-cyber-surface border border-cyber-cyan/20 rounded-lg text-cyber-text placeholder-cyber-text-muted/30 focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan/50 focus:outline-none transition-all duration-300 font-mono text-sm"
                        placeholder="your@email.com"
                        onMouseEnter={() => playSound('hover')}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono font-semibold text-cyber-cyan mb-2 uppercase tracking-wider">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-cyber-surface border border-cyber-cyan/20 rounded-lg text-cyber-text placeholder-cyber-text-muted/30 focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan/50 focus:outline-none transition-all duration-300 font-mono text-sm"
                      placeholder="What is this about?"
                      onMouseEnter={() => playSound('hover')}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono font-semibold text-cyber-cyan mb-2 uppercase tracking-wider">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-cyber-surface border border-cyber-cyan/20 rounded-lg text-cyber-text placeholder-cyber-text-muted/30 focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan/50 focus:outline-none transition-all duration-300 resize-none font-mono text-sm"
                      placeholder="Tell me about your project or idea..."
                      onMouseEnter={() => playSound('hover')}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 button-cyber rounded-lg font-cyber font-bold text-base disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
                    whileHover={{ scale: isLoading ? 1 : 1.02 }}
                    whileTap={{ scale: isLoading ? 1 : 0.98 }}
                    onMouseEnter={() => playSound('hover')}
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-cyber-bg border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send size={18} />
                    )}
                    {isLoading ? 'Opening Terminal Link...' : 'Send via WhatsApp'}
                  </motion.button>

                  {errorMsg && (
                    <motion.p
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-xs font-mono text-center mt-2"
                    >
                      {errorMsg}
                    </motion.p>
                  )}
                </form>
              )}
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div
            variants={itemVariants}
            className="text-center pt-16 border-t border-cyber-surface/60"
          >
            <p className="text-xl md:text-2xl font-cyber font-bold text-gradient-cyber mb-8">
              "Let's build something incredible together."
            </p>
            <p className="text-cyber-text-muted font-mono text-sm">
              © Kishore Abinash. All Rights Reserved.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;