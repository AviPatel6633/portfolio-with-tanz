import React, { useEffect, useState } from 'react';
import axiosClient from '../../api/axiosClient';
import { Link } from 'react-router-dom';

const HomeCyberpunk = () => {
  const [data, setData] = useState({ about: null, projects: [], skills: [], experiences: [] });
  const [typedBio, setTypedBio] = useState('');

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

  useEffect(() => {
    if (data.about) {
      let i = 0;
      const fullText = data.about.bio;
      const interval = setInterval(() => {
        setTypedBio(fullText.slice(0, i));
        i++;
        if (i > fullText.length) clearInterval(interval);
      }, 10);
      return () => clearInterval(interval);
    }
  }, [data.about]);

  if (!data.about) return <div className="min-h-screen bg-[#050510] flex items-center justify-center text-cyan-400 font-mono text-xl animate-pulse">Initializing Neural Link...</div>;

  return (
    <div className="min-h-screen bg-[#050510] text-gray-300 font-mono overflow-x-hidden selection:bg-fuchsia-500 selection:text-white relative">
      
      {/* Scanlines */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]"></div>

      {/* Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] z-0 pointer-events-none perspective-[1000px]">
        <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-[#050510]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Nav */}
        <nav className="py-8 flex flex-col sm:flex-row gap-6 sm:gap-0 justify-between items-center border-b border-cyan-500/30 mb-16 relative bg-[#050510]/80 backdrop-blur-sm sticky top-0 z-40">
          <div className="absolute bottom-0 left-0 w-32 h-[2px] bg-cyan-400 shadow-[0_0_15px_#22d3ee] animate-[pulse_2s_infinite]"></div>
          <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 tracking-wider hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all cursor-crosshair">
            {data.about.name.split(' ')[0]}<span className="text-fuchsia-500">::SYS</span>
          </div>
          <Link to="/admin/login" className="px-6 py-2 border-2 border-fuchsia-500 text-fuchsia-400 font-bold hover:bg-fuchsia-500 hover:text-white hover:shadow-[0_0_20px_rgba(217,70,239,0.8)] transition-all uppercase text-sm relative group overflow-hidden">
            <span className="relative z-10">Access_Terminal</span>
            <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent group-hover:left-[100%] transition-all duration-500"></div>
          </Link>
        </nav>

        {/* Hero */}
        <section className="mb-32 relative">
          <div className="absolute -left-6 top-0 w-2 h-full bg-gradient-to-b from-cyan-400 via-fuchsia-500 to-transparent"></div>
          
          <div className="inline-flex items-center gap-3 mb-6 bg-cyan-900/20 border border-cyan-500/50 px-4 py-1.5">
            <span className="w-2 h-2 bg-fuchsia-500 rounded-full shadow-[0_0_8px_#d946ef] animate-ping"></span>
            <p className="text-cyan-400 font-bold tracking-widest uppercase text-sm">User identified: Developer_Class</p>
          </div>

          {/* Glitching Title */}
          <div className="relative inline-block mb-12 w-full">
            <h1 className="text-5xl sm:text-6xl md:text-[7rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-fuchsia-500 uppercase tracking-tighter filter drop-shadow-[0_0_15px_rgba(34,211,238,0.6)] relative z-10 break-words">
              Digital<br/>Construct.
            </h1>
            <h1 className="text-5xl sm:text-6xl md:text-[7rem] font-black text-cyan-400 uppercase tracking-tighter absolute top-0 left-[2px] -z-10 mix-blend-screen opacity-70 animate-[pulse_100ms_infinite] break-words">
              Digital<br/>Construct.
            </h1>
            <h1 className="text-5xl sm:text-6xl md:text-[7rem] font-black text-fuchsia-500 uppercase tracking-tighter absolute top-0 -left-[2px] -z-20 mix-blend-screen opacity-70 animate-[pulse_150ms_infinite] break-words">
              Digital<br/>Construct.
            </h1>
          </div>

          <div className="bg-[#0a0a1a]/90 backdrop-blur border border-cyan-500 p-8 relative max-w-3xl shadow-[0_0_30px_rgba(0,255,255,0.15)] group hover:shadow-[0_0_40px_rgba(217,70,239,0.2)] transition-all">
            <div className="absolute top-0 right-0 p-2 bg-cyan-500 text-black text-xs font-bold uppercase">v 2.0.4</div>
            <div className="absolute -left-1 top-4 w-2 h-8 bg-fuchsia-500"></div>
            <div className="absolute -bottom-1 right-4 w-16 h-2 bg-cyan-500"></div>
            
            <p className="text-lg leading-relaxed text-gray-300 font-mono">
              <span className="text-cyan-400 mr-2 animate-pulse">$ root@system:~#</span> cat bio.txt<br/><br/>
              {typedBio}<span className="inline-block w-2 h-5 bg-cyan-400 ml-1 animate-pulse"></span>
            </p>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="mb-32">
          <h2 className="text-4xl font-black text-white mb-12 uppercase tracking-widest border-l-8 border-fuchsia-500 pl-6 shadow-[0_0_20px_rgba(217,70,239,0.4)] shadow-fuchsia-500/0 flex items-center gap-4">
            Executed_Protocols <span className="text-sm font-normal text-cyan-400 bg-cyan-900/30 px-2 py-1 border border-cyan-500/50">[Projects]</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {data.projects.map((proj, i) => (
              <div key={i} className="bg-[#0a0a1a]/90 backdrop-blur border border-cyan-500/40 p-8 relative overflow-hidden group hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,255,255,0.2)]">
                
                {/* Diagonal strip */}
                <div className="absolute -right-12 -top-12 w-32 h-32 bg-gradient-to-br from-fuchsia-500/20 to-transparent rotate-45 group-hover:scale-150 transition-transform duration-500"></div>
                
                <div className="text-cyan-500 font-black text-xl mb-2 opacity-50">0x{String(i+1).padStart(2, '0')}</div>
                <h3 className="text-3xl font-black text-white mb-4 group-hover:text-cyan-400 transition-colors tracking-wide uppercase">{proj.title}</h3>
                <p className="text-gray-400 mb-8 text-base leading-relaxed h-20 overflow-hidden relative">
                  {proj.description}
                  <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-[#0a0a1a] to-transparent"></div>
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {proj.technologies.map(tech => (
                    <span key={tech} className="px-3 py-1.5 text-xs bg-black text-cyan-300 border border-cyan-500/50 uppercase font-bold tracking-wider group-hover:bg-cyan-900/50 transition-colors">{tech}</span>
                  ))}
                </div>
                
                {/* Decorative UI elements */}
                <div className="absolute bottom-4 right-4 text-fuchsia-500/50 text-xs font-bold">[ACTIVE]</div>
                <div className="absolute top-0 left-0 w-8 h-1 bg-cyan-400"></div>
                <div className="absolute bottom-0 right-0 w-8 h-1 bg-fuchsia-500"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills & Experience */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 mb-32">
          <section>
            <h2 className="text-4xl font-black text-white mb-12 uppercase tracking-widest border-l-8 border-cyan-500 pl-6 shadow-[0_0_20px_rgba(34,211,238,0.4)] shadow-cyan-500/0">Combat_Skills</h2>
            <div className="flex flex-wrap gap-4">
              {data.skills.map((skill, i) => (
                <div key={i} className="px-5 py-3 bg-[#0a0a1a] border border-cyan-500/30 text-cyan-300 font-bold flex items-center gap-3 hover:bg-cyan-900/60 hover:border-cyan-400 hover:scale-105 transition-all cursor-crosshair shadow-[0_0_15px_rgba(0,255,255,0.1)] hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                  <span className="w-2 h-2 bg-fuchsia-500 inline-block shadow-[0_0_8px_#d946ef]"></span>
                  {skill.name}
                  <span className="ml-auto text-xs opacity-50">{skill.proficiency}%</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-4xl font-black text-white mb-12 uppercase tracking-widest border-l-8 border-fuchsia-500 pl-6 shadow-[0_0_20px_rgba(217,70,239,0.4)] shadow-fuchsia-500/0">Mission_Log</h2>
            <div className="space-y-10 relative before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-cyan-500 before:to-fuchsia-500">
              {data.experiences.map((exp, i) => (
                <div key={i} className="pl-12 relative group hover:bg-[#0a0a1a]/50 p-4 -ml-4 rounded-r-lg border-r-2 border-transparent hover:border-cyan-400 transition-all">
                  {/* Glowing Node */}
                  <div className="absolute left-[3px] top-6 w-4 h-4 rounded-full bg-[#050510] border-4 border-cyan-400 shadow-[0_0_12px_#22d3ee] group-hover:border-fuchsia-500 group-hover:shadow-[0_0_15px_#d946ef] transition-all"></div>
                  
                  <h3 className="text-2xl font-black text-white mb-2 uppercase">{exp.role} <br className="md:hidden"/><span className="text-cyan-400 text-xl font-bold">@ {exp.company}</span></h3>
                  <div className="inline-flex text-xs text-fuchsia-400 bg-fuchsia-900/20 border border-fuchsia-500/30 px-3 py-1 font-bold uppercase tracking-widest mb-4">
                    {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase()} // {exp.current ? 'ACTIVE' : new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase()}
                  </div>
                  <p className="text-gray-400 text-base leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <footer className="py-12 border-t-2 border-cyan-500/50 text-center flex flex-col items-center">
          <div className="flex gap-6 mb-8">
            <a href={data.about.socialLinks?.github || '#'} className="px-6 py-2 bg-black border border-cyan-500 text-cyan-400 hover:bg-cyan-900/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all uppercase font-bold text-sm">GitHub</a>
            <a href={data.about.socialLinks?.linkedin || '#'} className="px-6 py-2 bg-black border border-fuchsia-500 text-fuchsia-400 hover:bg-fuchsia-900/50 hover:shadow-[0_0_15px_rgba(217,70,239,0.5)] transition-all uppercase font-bold text-sm">LinkedIn</a>
          </div>
          <p className="text-cyan-600 uppercase tracking-widest font-bold text-sm bg-black px-4 py-2 border border-cyan-900 shadow-[inset_0_0_10px_rgba(34,211,238,0.1)]">
            Connection Terminated.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default HomeCyberpunk;
