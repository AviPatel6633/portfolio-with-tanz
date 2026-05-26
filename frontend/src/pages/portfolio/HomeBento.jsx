import React, { useEffect, useState, useRef } from 'react';
import axiosClient from '../../api/axiosClient';
import { Link } from 'react-router-dom';

const TiltCard = ({ children, className }) => {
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
    >
      {children}
    </div>
  );
};

const HomeBento = () => {
  const [data, setData] = useState({ about: null, projects: [], skills: [], experiences: [] });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [aboutRes, projRes, skillRes, expRes] = await Promise.all([
          axiosClient.get('/about'),
          axiosClient.get('/projects'),
          axiosClient.get('/skills'),
          axiosClient.get('/experiences')
        ]);
        setData({
          about: aboutRes.data.data[0] || null,
          projects: projRes.data.data || [],
          skills: skillRes.data.data || [],
          experiences: expRes.data.data || []
        });
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  if (!data.about) return <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-400">Loading experience...</div>;

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#000000] text-[#1d1d1f] dark:text-[#f5f5f7] font-sans transition-colors selection:bg-blue-200 dark:selection:bg-blue-900 p-4 md:p-8 relative overflow-hidden">
      
      {/* Moving background blurred orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-blue-400/20 dark:bg-blue-600/20 rounded-full filter blur-[150px] animate-[spin_20s_linear_infinite] pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-purple-400/20 dark:bg-purple-600/20 rounded-full filter blur-[150px] animate-[spin_25s_linear_infinite_reverse] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Nav */}
        <nav className="flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-center mb-10 px-4">
          <div className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400 text-center">
            {data.about.name}
          </div>
          <Link to="/admin/login" className="px-6 py-2.5 rounded-full bg-white/80 dark:bg-[#1d1d1f]/80 backdrop-blur-md shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:-translate-y-1 transition-all font-semibold text-sm">Dashboard</Link>
        </nav>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 auto-rows-[220px] gap-4 md:gap-6">
          
          {/* Main Hero Card (span 2x2) */}
          <TiltCard className="col-span-1 lg:col-span-2 row-span-2 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl rounded-[2.5rem] p-10 md:p-12 shadow-lg border border-white/50 dark:border-white/5 flex flex-col justify-between group">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-100/50 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-semibold mb-8 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]"></span>
                Available for work
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 break-words">
                Hi, I'm {data.about.name.split(' ')[0]}.<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">{data.about.title}</span>
              </h1>
            </div>
            <div className="flex gap-4">
              <a href={data.about.socialLinks?.linkedin || '#'} className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-sm font-bold text-xl">
                in
              </a>
              <a href={data.about.socialLinks?.github || '#'} className="w-14 h-14 rounded-full bg-gray-100 dark:bg-[#1d1d1f] flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all shadow-sm font-bold text-xl">
                gh
              </a>
            </div>
          </TiltCard>

          {/* Bio Card (span 2x1) */}
          <TiltCard className="col-span-1 lg:col-span-2 row-span-1 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-[2.5rem] p-8 md:p-10 shadow-lg border border-white/20 flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <h3 className="text-xl font-bold mb-3 opacity-90">About Me</h3>
            <p className="text-base md:text-lg text-blue-50 leading-relaxed font-medium">
              {data.about.bio}
            </p>
          </TiltCard>

          {/* Top Project Card (span 1x1) */}
          {data.projects[0] && (
            <TiltCard className="col-span-1 row-span-1 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-lg border border-white/50 dark:border-white/5 flex flex-col group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <h3 className="text-sm font-bold text-blue-500 mb-2 uppercase tracking-wider">Featured Project</h3>
              <h4 className="text-2xl font-extrabold mb-3 line-clamp-2">{data.projects[0].title}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mt-auto font-medium">{data.projects[0].description}</p>
            </TiltCard>
          )}

          {/* Skills Summary (span 1x1) */}
          <TiltCard className="col-span-1 row-span-1 bg-black dark:bg-white text-white dark:text-black rounded-[2.5rem] p-8 shadow-lg border border-gray-800 dark:border-gray-200 overflow-hidden relative group">
            <h3 className="text-xl font-bold mb-6">Core Stack</h3>
            <div className="flex flex-wrap gap-2 relative z-10">
              {data.skills.slice(0, 5).map(skill => (
                <span key={skill._id} className="px-3 py-1.5 text-sm bg-white/10 dark:bg-black/5 rounded-full font-semibold backdrop-blur-md border border-white/10 dark:border-black/10 group-hover:bg-white/20 dark:group-hover:bg-black/10 transition-colors">
                  {skill.name}
                </span>
              ))}
            </div>
            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-full filter blur-[50px] opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
          </TiltCard>

          {/* Experience Timeline (span 2x2) */}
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
                      {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} &mdash; {exp.current ? 'Present' : new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </p>
                    <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed font-medium">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </TiltCard>

          {/* Second Project Card (span 2x1) */}
          {data.projects[1] && (
            <TiltCard className="col-span-1 lg:col-span-2 row-span-1 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl rounded-[2.5rem] p-10 shadow-lg border border-white/50 dark:border-white/5 flex flex-col justify-center group">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-3xl font-extrabold group-hover:text-blue-500 transition-colors">{data.projects[1].title}</h4>
                <div className="px-4 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-bold">Project</div>
              </div>
              <p className="text-base text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 font-medium leading-relaxed">{data.projects[1].description}</p>
              <div className="flex gap-3">
                {data.projects[1].technologies.slice(0,3).map(t => (
                  <span key={t} className="text-sm font-bold text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-900 px-3 py-1 rounded-lg">#{t}</span>
                ))}
              </div>
            </TiltCard>
          )}

          {/* Contact / Email (span 2x1) */}
          <TiltCard className="col-span-1 lg:col-span-2 row-span-1 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl rounded-[2.5rem] p-10 shadow-lg border border-white/50 dark:border-white/5 flex items-center justify-between group cursor-pointer hover:bg-gray-50 dark:hover:bg-[#151515]" onClick={() => window.location.href = `mailto:${data.about.email}`}>
            <div>
              <h3 className="text-3xl font-extrabold mb-2">Let's work together</h3>
              <p className="text-gray-500 dark:text-gray-400 font-medium text-lg">Send me an email</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all shadow-lg text-2xl">
              &rarr;
            </div>
          </TiltCard>

        </div>
      </div>
    </div>
  );
};

export default HomeBento;
