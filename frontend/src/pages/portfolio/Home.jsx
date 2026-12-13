import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import ThemeToggle from '../../components/ui/ThemeToggle';
import ContactForm from '../../components/portfolio/ContactForm';
import ExternalLink from '../../components/portfolio/ExternalLink';
import { assetUrl } from '../../api/axiosClient';
import { formatDateRange, splitName } from '../../utils/format';

// Background orbs follow the mouse by writing styles directly (no page re-render).
const GlassOrbs = () => {
  const a = useRef(null);
  const b = useRef(null);
  useEffect(() => {
    const move = (ev) => {
      if (a.current) a.current.style.transform = `translate(${ev.clientX / -20}px, ${ev.clientY / -20}px)`;
      if (b.current) b.current.style.transform = `translate(${ev.clientX / 20}px, ${ev.clientY / 20}px)`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return (
    <>
      <div
        ref={a}
        className="fixed top-0 left-0 w-[60vw] h-[60vw] rounded-full filter blur-[120px] opacity-30 pointer-events-none transition-transform duration-1000 ease-out z-0 mix-blend-screen dark:mix-blend-color-dodge"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.8) 0%, rgba(147,51,234,0.4) 100%)' }}
      />
      <div
        ref={b}
        className="fixed bottom-0 right-0 w-[50vw] h-[50vw] bg-secondary/30 rounded-full filter blur-[100px] opacity-40 pointer-events-none transition-transform duration-1000 ease-out z-0 mix-blend-screen dark:mix-blend-color-dodge"
      />
    </>
  );
};

const contactClasses = {
  form: 'glass-card rounded-3xl p-8 md:p-10 space-y-6 border border-border/50 text-left',
  grid: 'grid grid-cols-1 md:grid-cols-2 gap-6',
  label: 'block text-sm font-semibold text-text-muted mb-2',
  input: 'w-full px-4 py-3 bg-surface border border-border rounded-xl text-text-main focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all',
  button: 'w-full rounded-2xl px-8 py-4 font-bold text-white bg-gradient-primary hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-60',
  error: 'p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 font-medium',
};

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-16 text-center relative z-10">
    <h2 className="text-4xl md:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-text-main to-text-muted">{title}</h2>
    {subtitle && <p className="text-text-muted text-xl max-w-2xl mx-auto font-medium">{subtitle}</p>}
    <div className="w-32 h-1.5 bg-gradient-primary mx-auto mt-8 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
  </div>
);

const GlassCard = ({ children, className = '' }) => {
  const spot = useRef(null);
  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (spot.current) {
      spot.current.style.background = `radial-gradient(600px circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(255,255,255,0.06), transparent 40%)`;
    }
  };
  return (
    <div
      onMouseMove={onMove}
      className={`glass-card rounded-3xl overflow-hidden relative group transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl border border-border/50 hover:border-primary/30 ${className}`}
    >
      <div ref={spot} className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

const Home = ({ data }) => {
  const { about, settings } = data;
  const { sections } = settings;
  const { first } = splitName(about.name);

  return (
    <div className="min-h-screen relative overflow-hidden bg-background font-sans selection:bg-primary/30 selection:text-text-main">
      
      <GlassOrbs />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/10 py-4 md:py-5 px-4 md:px-12 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-xl md:text-2xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-text-main to-text-muted">
            {first}<span className="text-primary animate-pulse">.</span>
          </div>
          <div className="flex items-center gap-4 md:gap-8 text-sm font-semibold text-text-muted">
            <div className="hidden md:flex items-center gap-8">
              {sections.experience && <a href="#experience" className="hover:text-primary transition-colors">Experience</a>}
              {sections.projects && <a href="#projects" className="hover:text-primary transition-colors">Projects</a>}
              {sections.skills && <a href="#skills" className="hover:text-primary transition-colors">Skills</a>}
              {sections.contact && <a href="#contact" className="hover:text-primary transition-colors">Contact</a>}
              <div className="w-px h-5 bg-border mx-2"></div>
            </div>
            <ThemeToggle />
            {settings.showAdminLink && <Link to="/admin/login" className="px-4 md:px-6 py-2 md:py-2.5 rounded-xl bg-surface-light hover:bg-white/10 text-text-main transition-all border border-border shadow-sm hover:shadow-primary/20 text-xs md:text-sm">Admin</Link>}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center max-w-6xl mx-auto pt-20 z-10">
        
        {/* Floating elements behind text */}
        <div className="absolute top-1/4 left-10 w-24 h-24 glass rounded-full animate-[bounce_4s_infinite] opacity-50 hidden md:block"></div>
        <div className="absolute bottom-1/4 right-10 w-32 h-32 glass rounded-3xl rotate-12 animate-[bounce_5s_infinite] opacity-50 hidden md:block"></div>

        {about.avatar && (
          <img src={assetUrl(about.avatar)} alt={about.name} className="w-28 h-28 rounded-full object-cover mb-8 border-4 border-primary/40 shadow-[0_0_30px_rgba(59,130,246,0.35)]" />
        )}
        {about.availableForWork !== false && (
        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass border border-primary/30 text-sm font-semibold text-primary mb-10 shadow-[0_0_20px_rgba(59,130,246,0.15)]">
          <span className="w-2.5 h-2.5 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)] animate-pulse"></span>
          Available for new opportunities
        </div>
        )}
        <p className="text-lg md:text-xl font-semibold text-primary mb-4">{about.name} · {about.title}</p>

        <h1 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-text-main to-text-muted/50 filter drop-shadow-sm break-words">
          Crafting digital <br className="hidden md:block"/>
          experiences with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">precision</span>.
        </h1>
        
        <p className="text-xl md:text-2xl text-text-muted max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
          {about.bio}
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <a href="#projects">
            <Button variant="primary" className="px-10 py-5 text-lg w-full sm:w-auto rounded-2xl font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)]">
              View My Work
            </Button>
          </a>
          <ExternalLink href={about.resumeLink || about.socialLinks?.linkedin}>
            <Button variant="secondary" className="px-10 py-5 text-lg w-full sm:w-auto group rounded-2xl glass font-bold">
              {about.resumeLink ? 'Download Resume' : 'Connect on LinkedIn'}
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 group-hover:text-primary transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </Button>
          </ExternalLink>
        </div>
      </section>

      {/* Experience Section */}
      {sections.experience && data.experiences.length > 0 && (
      <section id="experience" className="relative py-32 px-6 max-w-5xl mx-auto z-10">
        <SectionHeader title="Experience" subtitle="My professional journey so far." />
        <div className="space-y-8 relative before:absolute before:left-8 md:before:left-1/2 before:top-4 before:bottom-4 before:w-1 before:bg-gradient-to-b before:from-primary before:via-secondary before:to-primary before:-translate-x-1/2 before:rounded-full before:opacity-20">
          {data.experiences.map((exp, index) => (
            <div key={exp._id} className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group w-full ${index % 2 === 0 ? 'md:flex-row' : ''}`}>
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 w-5 h-5 rounded-full bg-background border-4 border-primary -translate-x-1/2 shadow-[0_0_15px_rgba(59,130,246,0.6)] group-hover:scale-150 group-hover:bg-primary transition-all duration-300 z-10"></div>
              
              <div className="w-full md:w-[45%] pl-20 md:pl-0">
                <GlassCard className="p-8">
                  <div className="flex flex-col gap-2 mb-4">
                    <h3 className="text-2xl font-bold text-text-main">{exp.role}</h3>
                    <p className="text-primary text-lg font-semibold">{exp.company}</p>
                    <div className="inline-block px-4 py-1.5 rounded-full bg-surface-light border border-border text-sm font-medium w-fit mt-2">
                      {formatDateRange(exp)}
                    </div>
                  </div>
                  <p className="text-text-muted leading-relaxed font-medium">
                    {exp.description}
                  </p>
                </GlassCard>
              </div>
            </div>
          ))}
        </div>
      </section>
      )}

      {/* Projects Section */}
      {sections.projects && data.projects.length > 0 && (
      <section id="projects" className="relative py-32 px-6 max-w-7xl mx-auto z-10">
        <SectionHeader title="Featured Projects" subtitle="Some of the key projects I've built." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {data.projects.map((proj) => (
            <GlassCard key={proj._id} className="flex flex-col h-full">
              {proj.image && <img src={assetUrl(proj.image)} alt={proj.title} loading="lazy" className="w-full aspect-video object-cover" />}
              <div className="p-10 flex-1 flex flex-col">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center mb-6 shadow-lg border border-white/10">
                  <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                </div>
                <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors text-text-main">{proj.title}</h3>
                <p className="text-text-muted mb-8 line-clamp-3 text-lg font-medium leading-relaxed flex-1">{proj.description}</p>
                <div className="flex flex-wrap gap-3 mt-auto pt-6 border-t border-border/50">
                  {proj.technologies.map(tech => (
                    <span key={tech} className="px-4 py-1.5 text-sm font-bold bg-surface border border-border rounded-lg text-text-main group-hover:border-primary/30 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
                {(proj.liveLink || proj.repoLink) && (
                  <div className="flex gap-4 mt-6 font-semibold">
                    <ExternalLink href={proj.liveLink} className="text-primary hover:underline">Live demo ↗</ExternalLink>
                    <ExternalLink href={proj.repoLink} className="text-text-muted hover:text-primary hover:underline">Source code ↗</ExternalLink>
                  </div>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
      )}

      {/* Skills Section */}
      {sections.skills && data.skills.length > 0 && (
      <section id="skills" className="relative py-32 px-6 max-w-5xl mx-auto z-10">
        <SectionHeader title="Technical Arsenal" subtitle="The technologies I use to build scalable products." />
        <div className="flex flex-wrap justify-center gap-5">
          {data.skills.map((skill) => (
            <GlassCard key={skill._id} className="px-8 py-5 flex items-center gap-4 cursor-default">
              <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)] group-hover:scale-150 transition-transform"></div>
              <span className="font-bold text-xl text-text-main">{skill.name}</span>
            </GlassCard>
          ))}
        </div>
      </section>
      )}

      {sections.contact && (
        <section id="contact" className="relative py-32 px-6 max-w-3xl mx-auto z-10">
          <SectionHeader title="Get in touch" subtitle="Have a project or role in mind? Send me a message." />
          <ContactForm classes={contactClasses} />
        </section>
      )}

      {/* Footer */}
      <footer className="relative z-10 py-16 mt-20 border-t border-border/50 glass">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8 text-text-main">Ready to collaborate?</h2>
          <div className="flex justify-center gap-8 mb-12">
            {about.socialLinks?.github && (
              <ExternalLink href={about.socialLinks.github} aria-label="GitHub" className="w-14 h-14 rounded-full glass border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/50 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
              </ExternalLink>
            )}
            {about.socialLinks?.linkedin && (
              <ExternalLink href={about.socialLinks.linkedin} aria-label="LinkedIn" className="w-14 h-14 rounded-full glass border border-border flex items-center justify-center text-text-muted hover:text-[#0a66c2] hover:border-[#0a66c2]/50 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(10,102,194,0.3)] transition-all">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </ExternalLink>
            )}
          </div>
          {about.email && <a href={`mailto:${about.email}`} className="block mb-6 text-primary font-semibold hover:underline">{about.email}</a>}
          <p className="text-text-muted font-medium">
            {settings.footerText || `© ${new Date().getFullYear()} ${about.name}. All rights reserved.`}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
