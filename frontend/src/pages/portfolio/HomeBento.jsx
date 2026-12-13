import { useRef } from 'react';
import { Link } from 'react-router-dom';
import ContactForm from '../../components/portfolio/ContactForm';
import ExternalLink from '../../components/portfolio/ExternalLink';
import { assetUrl } from '../../api/axiosClient';
import { formatDateRange, splitName } from '../../utils/format';

const contactClasses = {
  form: 'space-y-5',
  grid: 'grid grid-cols-1 md:grid-cols-2 gap-5',
  label: 'block text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2',
  input: 'w-full px-4 py-3 rounded-2xl bg-gray-100 dark:bg-[#1d1d1f] border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-black outline-none transition-all',
  button: 'w-full sm:w-auto px-8 py-3.5 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-lg transition-all disabled:opacity-60',
  error: 'p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 text-red-600 font-medium',
};

const TiltCard = ({ children, className, ...rest }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-all duration-300 ease-out will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

const HomeBento = ({ data }) => {
  const { about, settings } = data;
  const { sections } = settings;
  const { first } = splitName(about.name);
  const projects = sections.projects ? data.projects : [];
  const card = 'bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl rounded-[2.5rem] shadow-lg border border-white/50 dark:border-white/5';

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#000000] text-[#1d1d1f] dark:text-[#f5f5f7] font-sans transition-colors selection:bg-blue-200 dark:selection:bg-blue-900 p-4 md:p-8 relative overflow-hidden">
      
      {/* Moving background blurred orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-blue-400/20 dark:bg-blue-600/20 rounded-full filter blur-[150px] animate-[spin_20s_linear_infinite] pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-purple-400/20 dark:bg-purple-600/20 rounded-full filter blur-[150px] animate-[spin_25s_linear_infinite_reverse] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Nav */}
        <nav className="flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-center mb-10 px-4">
          <div className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400 text-center">
            {about.name}
          </div>
          <div className="flex gap-3">
            <ExternalLink href={about.resumeLink} className="px-6 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all font-semibold text-sm">Resume</ExternalLink>
            {settings.showAdminLink && <Link to="/admin/login" className="px-6 py-2.5 rounded-full bg-white/80 dark:bg-[#1d1d1f]/80 backdrop-blur-md shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:-translate-y-1 transition-all font-semibold text-sm">Dashboard</Link>}
          </div>
        </nav>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 auto-rows-[220px] gap-4 md:gap-6">
          
          {/* Main Hero Card (span 2x2) */}
          <TiltCard className="col-span-1 lg:col-span-2 row-span-2 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl rounded-[2.5rem] p-10 md:p-12 shadow-lg border border-white/50 dark:border-white/5 flex flex-col justify-between group">
            <div>
              <div className="flex items-center gap-4 mb-8">
                {about.avatar && <img src={assetUrl(about.avatar)} alt={about.name} className="w-14 h-14 rounded-full object-cover shadow" />}
                {about.availableForWork !== false && (
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-100/50 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-semibold shadow-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]"></span>
                    Available for work
                  </div>
                )}
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 break-words">
                Hi, I'm {first}.<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">{about.title}</span>
              </h1>
            </div>
            <div className="flex gap-4">
              <ExternalLink href={about.socialLinks?.linkedin} aria-label="LinkedIn" className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-sm font-bold text-xl">
                in
              </ExternalLink>
              <ExternalLink href={about.socialLinks?.github} aria-label="GitHub" className="w-14 h-14 rounded-full bg-gray-100 dark:bg-[#1d1d1f] flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all shadow-sm font-bold text-xl">
                gh
              </ExternalLink>
              <ExternalLink href={about.socialLinks?.twitter} aria-label="Twitter" className="w-14 h-14 rounded-full bg-gray-100 dark:bg-[#1d1d1f] flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all shadow-sm font-bold text-xl">
                x
              </ExternalLink>
            </div>
          </TiltCard>

          {/* Bio Card (span 2x1) */}
          <TiltCard className="col-span-1 lg:col-span-2 row-span-1 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-[2.5rem] p-8 md:p-10 shadow-lg border border-white/20 flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <h3 className="text-xl font-bold mb-3 opacity-90">About Me</h3>
            <p className="text-base md:text-lg text-blue-50 leading-relaxed font-medium">
              {about.bio}
            </p>
          </TiltCard>

          {/* Top Project Card (span 1x1) */}
          {projects[0] && (
            <TiltCard className="col-span-1 row-span-1 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-lg border border-white/50 dark:border-white/5 flex flex-col group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <h3 className="text-sm font-bold text-blue-500 mb-2 uppercase tracking-wider">Featured Project</h3>
              <h4 className="text-2xl font-extrabold mb-3 line-clamp-2">{projects[0].title}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mt-auto font-medium">{projects[0].description}</p>
              <div className="flex gap-3 mt-3 text-sm font-semibold relative z-10">
                <ExternalLink href={projects[0].liveLink} className="text-blue-500 hover:underline">Live ↗</ExternalLink>
                <ExternalLink href={projects[0].repoLink} className="text-gray-500 hover:underline">Code ↗</ExternalLink>
              </div>
            </TiltCard>
          )}

          {/* Skills Summary (span 1x1) */}
          {sections.skills && data.skills.length > 0 && (
          <TiltCard className="col-span-1 row-span-1 bg-black dark:bg-white text-white dark:text-black rounded-[2.5rem] p-8 shadow-lg border border-gray-800 dark:border-gray-200 overflow-hidden relative group">
            <h3 className="text-xl font-bold mb-6">Core Stack</h3>
            <div className="flex flex-wrap gap-2 relative z-10">
              {data.skills.slice(0, 8).map(skill => (
                <span key={skill._id} className="px-3 py-1.5 text-sm bg-white/10 dark:bg-black/5 rounded-full font-semibold backdrop-blur-md border border-white/10 dark:border-black/10 group-hover:bg-white/20 dark:group-hover:bg-black/10 transition-colors">
                  {skill.name}
                </span>
              ))}
            </div>
            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-full filter blur-[50px] opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
          </TiltCard>
          )}

          {/* Experience Timeline (span 2x2) */}
          {sections.experience && data.experiences.length > 0 && (
          <TiltCard className="col-span-1 lg:col-span-2 row-span-2 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl rounded-[2.5rem] p-10 shadow-lg border border-white/50 dark:border-white/5 overflow-y-auto custom-scrollbar relative">
            <h3 className="text-3xl font-extrabold mb-10 sticky top-0 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl py-2 z-10">Experience</h3>
            <div className="space-y-8 relative before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-200 dark:before:bg-gray-800">
              {data.experiences.map(exp => (
                <div key={exp._id} className="flex gap-6 relative group">
                  <div className="absolute left-[2px] top-1.5 w-2 h-2 rounded-full bg-blue-500 ring-4 ring-white dark:ring-[#111111] group-hover:scale-150 transition-transform"></div>
                  <div className="pl-6">
                    <h4 className="font-bold text-xl mb-1">{exp.role}</h4>
                    <p className="text-base font-semibold text-blue-500 mb-2">{exp.company}</p>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 bg-gray-100 dark:bg-[#1d1d1f] inline-block px-3 py-1 rounded-full">
                      {formatDateRange(exp)}
                    </p>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed font-medium">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </TiltCard>
          )}

          {/* Remaining projects */}
          {projects.slice(1).map((proj) => (
            <TiltCard key={proj._id} className={`col-span-1 lg:col-span-2 row-span-1 ${card} p-10 flex flex-col justify-center group overflow-hidden`}>
              <div className="flex justify-between items-start gap-4 mb-4">
                <h4 className="text-3xl font-extrabold group-hover:text-blue-500 transition-colors line-clamp-1">{proj.title}</h4>
                {proj.image ? (
                  <img src={assetUrl(proj.image)} alt="" loading="lazy" className="w-16 h-16 rounded-2xl object-cover shrink-0" />
                ) : (
                  <div className="px-4 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-bold">Project</div>
                )}
              </div>
              <p className="text-base text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 font-medium leading-relaxed">{proj.description}</p>
              <div className="flex flex-wrap items-center gap-3">
                {proj.technologies.slice(0, 3).map(t => (
                  <span key={t} className="text-sm font-bold text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-900 px-3 py-1 rounded-lg">#{t}</span>
                ))}
                <ExternalLink href={proj.liveLink} className="ml-auto text-sm font-semibold text-blue-500 hover:underline">Live ↗</ExternalLink>
                <ExternalLink href={proj.repoLink} className="text-sm font-semibold text-gray-500 hover:underline">Code ↗</ExternalLink>
              </div>
            </TiltCard>
          ))}

          {/* Contact / Email (span 2x1) */}
          {about.email && (
            <a href={`mailto:${about.email}`} className={`col-span-1 lg:col-span-2 row-span-1 ${card} p-10 flex items-center justify-between group hover:bg-gray-50 dark:hover:bg-[#151515] transition-colors`}>
              <div>
                <h3 className="text-3xl font-extrabold mb-2">Let's work together</h3>
                <p className="text-gray-500 dark:text-gray-400 font-medium text-lg break-all">{about.email}</p>
              </div>
              <div className="w-16 h-16 shrink-0 rounded-full bg-blue-500 text-white flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all shadow-lg text-2xl">
                &rarr;
              </div>
            </a>
          )}

        </div>

        {sections.contact && (
          <section id="contact" className={`${card} p-8 md:p-12 mt-6`}>
            <h2 className="text-3xl font-extrabold mb-2">Send a message</h2>
            <p className="text-gray-500 dark:text-gray-400 font-medium mb-8">I usually reply within a day or two.</p>
            <ContactForm classes={contactClasses} />
          </section>
        )}

        <footer className="text-center text-sm text-gray-500 dark:text-gray-400 font-medium py-10">
          {settings.footerText || `© ${new Date().getFullYear()} ${about.name}`}
        </footer>
      </div>
    </div>
  );
};

export default HomeBento;
