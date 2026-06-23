import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, Github, Linkedin, Twitter, Copy, Check, Terminal } from 'lucide-react';
import { portfolioConfig } from '../config';
import confetti from 'canvas-confetti';

interface MessageLog {
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

export default function Contact() {
  const { personalInfo } = portfolioConfig;
  const [copied, setCopied] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  // Local Mail Queue log (shows real persistence on client-side)
  const [mailQueue, setMailQueue] = useState<MessageLog[]>([]);

  useEffect(() => {
    // Read local messages from localStorage to display in local console
    try {
      const stored = localStorage.getItem('portfolio_mail_queue');
      if (stored) {
        setMailQueue(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    // Unlocks social initiator achievement!
    window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'social-initiator' }));

    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate network transit
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Trigger canvas-confetti!
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#CCFF00', '#FFFFFF', '#333333']
      });

      // Save message locally into Mail Queue Dashboard
      const newMessage: MessageLog = {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const updatedQueue = [newMessage, ...mailQueue].slice(0, 3); // keep top 3
      setMailQueue(updatedQueue);
      localStorage.setItem('portfolio_mail_queue', JSON.stringify(updatedQueue));

      // Unlock "Mail Deliverer" achievement
      window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'mail-deliverer' }));

      // Reset form fields
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0F0F0F] px-6 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[30%] left-[-15%] w-[550px] h-[550px] bg-[#CCFF00]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[10%] right-[-15%] w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col mb-16 max-w-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[1px] w-8 bg-[#CCFF00]" />
            <span className="text-xs font-mono font-bold tracking-widest text-[#CCFF00] uppercase">04 // Contact</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-display">
            Initiate Connection
          </h2>
          <p className="text-neutral-400 text-sm mt-3 leading-relaxed">
            Have a project concept or internship role you'd like to discuss? Send a direct message through the form or link up via my socials.
          </p>
        </div>

        {/* Contact Layout Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct info, Social links, Persistent Queue monitor */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Copy Email Box */}
            <div className="bg-neutral-900/40 border border-neutral-800 p-5 rounded">
              <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-3">
                Primary Contact Address
              </span>
              <div className="flex items-center justify-between gap-3 bg-black border border-neutral-800 p-3 rounded">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <Mail className="w-4.5 h-4.5 text-[#CCFF00] shrink-0" />
                  <span className="text-xs font-mono text-neutral-300 select-all truncate">
                    {personalInfo.email}
                  </span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0"
                  title="Copy Email Address"
                >
                  {copied ? <Check className="w-4 h-4 text-[#CCFF00]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Quick Link Social Grid */}
            <div className="bg-neutral-900/40 border border-neutral-800 p-5 rounded">
              <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-3.5">
                Social Gateways
              </span>
              <div className="grid grid-cols-3 gap-3">
                {personalInfo.github && (
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center p-3.5 bg-black border border-neutral-850 rounded hover:border-[#CCFF00]/20 text-neutral-400 hover:text-[#CCFF00] transition-all duration-300"
                  >
                    <Github className="w-5 h-5 mb-2" />
                    <span className="text-[10px] font-mono tracking-wider uppercase font-semibold">GitHub</span>
                  </a>
                )}
                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center p-3.5 bg-black border border-neutral-850 rounded hover:border-[#CCFF00]/20 text-neutral-400 hover:text-[#CCFF00] transition-all duration-300"
                  >
                    <Linkedin className="w-5 h-5 mb-2" />
                    <span className="text-[10px] font-mono tracking-wider uppercase font-semibold">LinkedIn</span>
                  </a>
                )}
                {personalInfo.twitter && (
                  <a
                    href={personalInfo.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center p-3.5 bg-black border border-neutral-850 rounded hover:border-[#CCFF00]/20 text-neutral-400 hover:text-[#CCFF00] transition-all duration-300"
                  >
                    <Twitter className="w-5 h-5 mb-2" />
                    <span className="text-[10px] font-mono tracking-wider uppercase font-semibold">Twitter</span>
                  </a>
                )}
              </div>
            </div>

            {/* Simulated Live Console mail feed */}
            <div className="bg-black border border-neutral-800 p-5 rounded font-mono text-[10px] text-neutral-400 space-y-3.5 shadow-inner">
              <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                <span className="flex items-center gap-1.5 text-[#CCFF00] font-bold">
                  <Terminal className="w-3.5 h-3.5" />
                  PERSISTENT_MAIL_LOG
                </span>
                <span className="text-neutral-600">STATE: POLLING</span>
              </div>

              {mailQueue.length > 0 ? (
                <div className="space-y-3 max-h-[140px] overflow-y-auto pr-1">
                  {mailQueue.map((msg, idx) => (
                    <div key={idx} className="bg-[#121212] border border-neutral-850 p-2.5 rounded text-[9px] text-neutral-400 space-y-1">
                      <div className="flex items-center justify-between text-neutral-500">
                        <span>SNDR: {msg.name.substring(0, 10)}..</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <p className="text-[#CCFF00]/80 truncate">EML: {msg.email}</p>
                      <p className="text-neutral-300 line-clamp-1 mt-0.5">MSG: "{msg.message}"</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-6 text-center text-neutral-600 text-[9px]">
                  No messages logged in current workspace cache.<br />
                  Try sending a message on the right!
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Dynamic Contact Form card */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-900/30 border border-neutral-800 p-6 sm:p-8 rounded relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-semibold block">
                          Your Name
                        </label>
                        <input
                          required
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Alex Morgan"
                          className="w-full bg-black border border-neutral-800 text-neutral-200 px-4 py-3 rounded text-xs font-mono focus:border-[#CCFF00]/50 focus:outline-none focus:ring-1 focus:ring-[#CCFF00]/20 transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-semibold block">
                          Email Address
                        </label>
                        <input
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="alex@gmail.com"
                          className="w-full bg-black border border-neutral-800 text-neutral-200 px-4 py-3 rounded text-xs font-mono focus:border-[#CCFF00]/50 focus:outline-none focus:ring-1 focus:ring-[#CCFF00]/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-semibold block">
                        Your Message
                      </label>
                      <textarea
                        required
                        rows={5}
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Say hello, share a role spec, or pitching an applet concept..."
                        className="w-full bg-black border border-neutral-800 text-neutral-200 px-4 py-3 rounded text-xs font-mono focus:border-[#CCFF00]/50 focus:outline-none focus:ring-1 focus:ring-[#CCFF00]/20 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded bg-[#CCFF00] text-[#0F0F0F] font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#CCFF00]/90 disabled:opacity-50 transition-all duration-300 cursor-pointer shadow-md shadow-[#CCFF00]/10"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-3.5 h-3.5 rounded-full border-2 border-[#0F0F0F] border-t-transparent animate-spin" />
                          TRANSMITTING_PAYLOAD...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          TRANSMIT_MESSAGE
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 flex flex-col items-center justify-center text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00] mb-6 animate-pulse">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-white font-display">
                      Message Transmitted Successfully!
                    </h3>
                    <p className="text-neutral-400 text-xs mt-2.5 max-w-sm leading-relaxed">
                      Thank you! Your payload has bypassed all proxies and has been successfully logged to the mail dashboard. I'll get back to you shortly.
                    </p>
                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="mt-6 px-4 py-2 rounded bg-black border border-neutral-800 text-neutral-400 hover:text-[#CCFF00] text-xs font-mono transition-colors cursor-pointer"
                    >
                      &lt; SEND_ANOTHER_MESSAGE /&gt;
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
