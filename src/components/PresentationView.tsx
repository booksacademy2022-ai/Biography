import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Sparkles, 
  Mail, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Twitter, 
  Globe, 
  Quote, 
  Send,
  CheckCircle,
  Inbox
} from 'lucide-react';
import { BiographyData, ThemeColors, TimelineItem } from '../types';

interface PresentationViewProps {
  data: BiographyData;
  activeTheme: ThemeColors;
  onSendMessage: (senderName: string, senderEmail: string, messageText: string) => void;
}

export default function PresentationView({ data, activeTheme, onSendMessage }: PresentationViewProps) {
  const [timelineFilter, setTimelineFilter] = useState<'all' | 'career' | 'education' | 'milestone' | 'creative'>('all');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const filteredTimeline = data.timeline.filter(item => {
    if (timelineFilter === 'all') return true;
    return item.category === timelineFilter;
  });

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError('All fields are required.');
      return;
    }
    setFormError('');
    onSendMessage(formData.name, formData.email, formData.message);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setFormSubmitted(false);
    }, 4000);
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'github': return <Github className="w-5 h-5" />;
      case 'linkedin': return <Linkedin className="w-5 h-5" />;
      case 'twitter': return <Twitter className="w-5 h-5" />;
      case 'email': return <Mail className="w-5 h-5" />;
      default: return <Globe className="w-5 h-5" />;
    }
  };

  const getTimelineIcon = (category: string) => {
    switch (category) {
      case 'career': return <Briefcase className="w-4 h-4" />;
      case 'education': return <GraduationCap className="w-4 h-4" />;
      case 'milestone': return <Award className="w-4 h-4" />;
      case 'creative': return <Sparkles className="w-4 h-4" />;
      default: return <Award className="w-4 h-4" />;
    }
  };

  return (
    <div className={`w-full min-h-screen transition-colors duration-500 p-4 md:p-8 ${activeTheme.bg} ${activeTheme.textPrimary} ${activeTheme.fontBody}`}>
      <div className="max-w-4xl mx-auto space-y-12 pb-16">
        
        {/* Header Hero */}
        <motion.header 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`relative rounded-3xl p-6 md:p-10 border overflow-hidden ${activeTheme.cardBg} ${activeTheme.border}`}
          id="bio-header"
        >
          {/* Accent Gold Block (if bold_typography) */}
          {activeTheme.id === 'bold_typography' && (
            <div className="absolute top-10 right-10 w-36 h-48 border border-[#D4AF37]/25 z-0 pointer-events-none rounded-xl hidden md:block" />
          )}

          {/* Decorative Vertical Rail */}
          {activeTheme.id === 'bold_typography' && (
            <div className="absolute right-[-140px] top-[140px] rotate-90 origin-right text-[10px] font-mono tracking-[0.5em] text-[#D4AF37]/50 hidden xl:block uppercase select-none">
              COGNITIVE ARCHITECTURE &amp; DIGITAL SYSTEMS — EST. 2015
            </div>
          )}

          {/* Accent Glow Ring (if cosmic/editorial) */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-current opacity-[0.03] rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
            {/* Avatar Photo Frame */}
            <div className="relative group shrink-0">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-yellow-600 to-indigo-600 opacity-20 blur-sm group-hover:opacity-40 transition duration-500" />
              <img 
                src={data.avatarUrl} 
                alt={data.name} 
                referrerPolicy="no-referrer"
                className={`relative w-40 h-40 md:w-44 md:h-44 object-cover rounded-2xl border-2 ${activeTheme.border} shadow-xl`}
              />
              <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md text-xs text-white px-2 py-0.5 rounded-full font-mono">
                {data.pronouns}
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left space-y-4">
              <div>
                <span className={`text-xs uppercase font-mono tracking-widest ${activeTheme.accentText} block mb-1`}>
                  Biography &amp; Portfolio
                </span>
                <h1 className={`${activeTheme.id === 'bold_typography' ? 'text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-3 block' : 'text-4xl md:text-5xl font-bold tracking-tight'} ${activeTheme.fontHeading}`}>
                  {data.name}
                </h1>
                <p className={`text-lg md:text-xl font-medium mt-2 leading-relaxed opacity-95 ${activeTheme.fontHeading}`}>
                  {data.role}
                </p>
                <div className="mt-1 flex flex-wrap justify-center md:justify-start gap-y-1 gap-x-4 text-sm opacity-80">
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4" />
                    {data.company}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {data.location}
                  </span>
                </div>
              </div>

              <p className="text-base leading-relaxed max-w-2xl">
                {data.tagline}
              </p>

              {/* Social Links */}
              <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
                {data.socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-xl border transition-all duration-300 ${activeTheme.border} hover:scale-105 hover:shadow-md flex items-center justify-center`}
                    style={{ backgroundColor: 'rgba(156, 163, 175, 0.05)' }}
                    title={link.platform}
                  >
                    {getPlatformIcon(link.platform)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.header>

        {/* Narrative / About Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className={`grid grid-cols-1 md:grid-cols-3 gap-6`}
          id="bio-about"
        >
          {/* Main Bio Text */}
          <div className={`md:col-span-2 rounded-3xl p-6 md:p-8 border ${activeTheme.cardBg} ${activeTheme.border} flex flex-col justify-between space-y-6`}>
            <div>
              <span className={`text-[10px] uppercase font-mono tracking-[0.2em] block mb-2 ${activeTheme.accentText}`}>
                01. Biography
              </span>
              <h2 className={`text-2xl font-bold mb-4 ${activeTheme.fontHeading}`}>
                The Narrative
              </h2>
              <p className="text-lg leading-relaxed font-light mb-4">
                {data.shortBio}
              </p>
              <p className="text-base leading-relaxed opacity-85 whitespace-pre-line">
                {data.extendedBio}
              </p>
            </div>
            
            {/* Download Link */}
            <div className="pt-4 border-t border-dashed opacity-60 flex items-center justify-between text-xs font-mono">
              <span>Primary Contact: {data.email}</span>
              <span className="flex items-center gap-1 cursor-not-allowed">
                Digital Passport <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* Quote Panel */}
          <div className="flex flex-col gap-6">
            <div className={`rounded-3xl p-6 md:p-8 border ${activeTheme.cardBg} ${activeTheme.border} flex-1 flex flex-col justify-center relative overflow-hidden`}>
              <Quote className="absolute top-4 right-4 w-12 h-12 opacity-10 pointer-events-none" />
              <div className="space-y-4">
                <p className={`text-lg italic leading-relaxed ${activeTheme.fontHeading}`}>
                  "{data.quoteText}"
                </p>
                <div className="text-xs font-mono opacity-70">
                  — {data.quoteAuthor}
                </div>
              </div>
            </div>

            {/* Core Metrics Summary */}
            <div className={`rounded-3xl p-6 border ${activeTheme.cardBg} ${activeTheme.border} space-y-3`}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-mono opacity-80">
                <Sparkles className="w-4 h-4" />
                Current Focus Status
              </div>
              <p className="text-sm font-semibold">
                Available for advising, lectures, & collaborations.
              </p>
              <div className="flex gap-1.5 items-center">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                <span className="text-xs font-mono opacity-85">Active Connection Node</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Skills Gauge Grid */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className={`rounded-3xl p-6 md:p-8 border ${activeTheme.cardBg} ${activeTheme.border} space-y-6`}
          id="bio-skills"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className={`text-[10px] uppercase font-mono tracking-[0.2em] block mb-2 ${activeTheme.accentText}`}>
                02. Competencies &amp; Domains
              </span>
              <h2 className={`text-2xl font-bold ${activeTheme.fontHeading}`}>
                Intellectual &amp; Technical Domains
              </h2>
              <p className="text-sm opacity-80">
                Core competencies built through interdisciplinary integration.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.skills.map((skill) => (
              <div key={skill.id} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{skill.name}</span>
                  <span className="font-mono text-xs opacity-70">{skill.proficiency}%</span>
                </div>
                <div className="h-2 w-full bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full ${activeTheme.accent}`}
                  />
                </div>
                <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">
                  {skill.category}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Timeline Timeline */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className={`rounded-3xl p-6 md:p-8 border ${activeTheme.cardBg} ${activeTheme.border} space-y-8`}
          id="bio-timeline"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className={`text-[10px] uppercase font-mono tracking-[0.2em] block mb-2 ${activeTheme.accentText}`}>
                03. Chronicle / Milestones
              </span>
              <h2 className={`text-2xl font-bold ${activeTheme.fontHeading}`}>
                Chronological Milestones
              </h2>
              <p className="text-sm opacity-80">
                A historical mapping of key contributions and educational foundations.
              </p>
            </div>

            {/* Timeline Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {(['all', 'career', 'education', 'milestone', 'creative'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setTimelineFilter(filter)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all capitalize border ${
                    timelineFilter === filter
                      ? `${activeTheme.accent} text-white ${activeTheme.border}`
                      : `${activeTheme.border} hover:bg-black/5 dark:hover:bg-white/5`
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="relative border-l border-current/20 ml-3 pl-6 md:pl-8 space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredTimeline.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="relative group"
                >
                  {/* Timeline dot */}
                  <span className={`absolute -left-[35px] md:-left-[43px] top-1.5 p-1 rounded-full border bg-neutral-100 dark:bg-neutral-900 ${activeTheme.border} group-hover:scale-110 transition-transform`}>
                    <span className={`flex items-center justify-center w-6 h-6 rounded-full text-white ${activeTheme.accent}`}>
                      {getTimelineIcon(item.category)}
                    </span>
                  </span>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <span className={`text-sm font-mono font-bold ${activeTheme.accentText}`}>
                        {item.year}
                      </span>
                      <h3 className={`text-lg font-bold ${activeTheme.fontHeading}`}>
                        {item.title}
                      </h3>
                    </div>
                    {item.subtitle && (
                      <p className="text-sm font-medium opacity-80">
                        {item.subtitle}
                      </p>
                    )}
                    <p className="text-sm opacity-70 leading-relaxed max-w-2xl pt-1">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {filteredTimeline.length === 0 && (
              <p className="text-sm text-center py-8 opacity-60 font-mono">
                No timeline items found in this category.
              </p>
            )}
          </div>
        </motion.section>

        {/* Contact Form */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className={`rounded-3xl p-6 md:p-8 border ${activeTheme.cardBg} ${activeTheme.border} space-y-6`}
          id="bio-contact"
        >
          <div>
            <span className={`text-[10px] uppercase font-mono tracking-[0.2em] block mb-2 ${activeTheme.accentText}`}>
              04. Secure Transmission Channel
            </span>
            <h2 className={`text-2xl font-bold ${activeTheme.fontHeading}`}>
              Secure Transmission Console
            </h2>
            <p className="text-sm opacity-80">
              Initiate contact or query. Transmissions are compiled and accessible to {data.name}.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!formSubmitted ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmitContact} 
                className="space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider opacity-85">Your Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Dr. Jordan Mercer"
                      className={`w-full px-4 py-2.5 rounded-xl border bg-black/5 dark:bg-white/5 focus:outline-none focus:ring-1 focus:ring-current ${activeTheme.border}`}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider opacity-85">Your Email</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jordan@mercer-labs.org"
                      className={`w-full px-4 py-2.5 rounded-xl border bg-black/5 dark:bg-white/5 focus:outline-none focus:ring-1 focus:ring-current ${activeTheme.border}`}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider opacity-85">Transmission Message</label>
                  <textarea 
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Evelyn, I read your paper on quantum algorithmic ethics. Would you be interested in joining our upcoming advisory panel?"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-black/5 dark:bg-white/5 focus:outline-none focus:ring-1 focus:ring-current ${activeTheme.border} resize-none`}
                  />
                </div>

                {formError && (
                  <p className="text-xs text-rose-500 font-mono">
                    {formError}
                  </p>
                )}

                <div className="flex justify-between items-center pt-2">
                  <div className="flex items-center gap-1.5 text-xs font-mono opacity-60">
                    <Inbox className="w-4 h-4" />
                    Secure Local Buffer Protocol Active
                  </div>
                  <button
                    type="submit"
                    className={`px-5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider text-white shadow-md flex items-center gap-2 ${activeTheme.accent} ${activeTheme.accentHover} active:scale-95 transition-all`}
                  >
                    Transmit Query
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-4"
              >
                <CheckCircle className={`w-16 h-16 ${activeTheme.accentText}`} />
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-mono uppercase tracking-wider">Transmission Relayed</h3>
                  <p className="text-sm max-w-md opacity-85">
                    Your query has been securely written into the local workspace simulator. You can inspect it in the editor inbox on the right!
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {/* Footer */}
        <footer className="text-center pt-8 border-t border-current/10 opacity-65 space-y-2">
          <p className="text-xs font-mono">
            &copy; {new Date().getFullYear()} {data.name}. Decentralized Sovereign Node.
          </p>
          <p className="text-[10px] font-mono tracking-widest uppercase">
            Active Theme: {activeTheme.name}
          </p>
        </footer>

      </div>
    </div>
  );
}
