import React, { useEffect, useState } from 'react';
import axiosClient from '../../api/axiosClient';
import { Link } from 'react-router-dom';

const HomeBrutalist = () => {
  const [data, setData] = useState({ about: null, projects: [], skills: [], experiences: [] });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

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

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!data.about) return <div className="min-h-screen bg-[#e5e5e5] text-black flex items-center justify-center font-mono uppercase tracking-widest text-4xl animate-pulse">Loading_SYS_DATA...</div>;

  return (
    <div className="min-h-screen bg-[#e5e5e5] text-black font-mono selection:bg-[#ff00ff] selection:text-white transition-colors relative overflow-x-hidden">
      
      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      {/* Custom Cursor Circle */}
      <div 
        className="fixed w-8 h-8 border-2 border-black rounded-full pointer-events-none z-[110] transition-transform duration-75 ease-out hidden md:block mix-blend-difference"
        style={{ transform: `translate(${mousePos.x - 16}px, ${mousePos.y - 16}px)` }}
      ></div>

      {/* Top Nav */}
      <nav className="border-b-4 border-black p-4 flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#e5e5e5] sticky top-0 z-50">
        <div className="text-3xl sm:text-4xl font-black uppercase tracking-tighter hover:text-[#ff00ff] transition-colors cursor-crosshair">
          {data.about.name.split(' ')[0]}<span className="text-[#00ff00] animate-pulse">_</span>{data.about.name.split(' ')[1]}
        </div>
        <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest">
          <a href="#about" className="hover:bg-black hover:text-white px-2 py-1 transition-all">About</a>
          <a href="#projects" className="hover:bg-black hover:text-white px-2 py-1 transition-all">Projects</a>
          <a href="#experience" className="hover:bg-black hover:text-white px-2 py-1 transition-all">Experience</a>
        </div>
        <Link to="/admin/login" className="border-4 border-black px-6 py-2 text-sm font-black uppercase bg-[#00ff00] hover:bg-[#ff00ff] hover:text-white hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#000000] transition-all">SYS_ADMIN</Link>
      </nav>

      {/* Scrolling Marquee */}
      <div className="bg-black text-[#00ff00] py-3 overflow-hidden border-b-4 border-black flex whitespace-nowrap">
        <div className="animate-[marquee_15s_linear_infinite] flex gap-8 text-xl font-black uppercase tracking-widest">
          <span>&bull; AVAILABLE FOR NEW OPPORTUNITIES</span>
          <span>&bull; FULL-STACK ENGINEERING</span>
          <span>&bull; DIGITAL CRAFTSMAN</span>
          <span>&bull; AVAILABLE FOR NEW OPPORTUNITIES</span>
          <span>&bull; FULL-STACK ENGINEERING</span>
          <span>&bull; DIGITAL CRAFTSMAN</span>
        </div>
      </div>

      {/* Hero */}
      <header className="border-b-4 border-black flex flex-col justify-center px-4 md:px-12 relative overflow-hidden bg-[#e5e5e5]">
        {/* Giant background text */}
        <div className="absolute -right-10 top-0 text-[10rem] leading-none font-black text-black opacity-5 pointer-events-none break-all select-none">
          {data.about.title.replace(' ', '')}
        </div>
        
        <div className="max-w-7xl mx-auto w-full z-10 relative">
          <div className="inline-block border-4 border-black px-4 py-2 mb-8 bg-[#ff00ff] text-white font-black uppercase text-sm tracking-widest shadow-[6px_6px_0px_0px_#000000] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[10px_10px_0px_0px_#000000] transition-all cursor-crosshair">
            Web Developer
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-[8rem] font-black uppercase leading-[0.9] tracking-tighter mb-10 mix-blend-exclusion break-words">
            {data.about.name.split(' ')[0]}_
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-black" style={{ WebkitTextStroke: 'max(1px, 0.05em) black' }}>{data.about.name.split(' ')[1]} .</span>
          </h1>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <p className="text-xl md:text-3xl max-w-2xl font-bold border-l-8 border-[#00ff00] pl-6 py-2 leading-tight uppercase">
              {data.about.bio}
            </p>
            <div className="w-24 h-24 border-8 border-black flex items-center justify-center animate-[spin_10s_linear_infinite] rounded-full bg-white shrink-0">
              <span className="text-5xl font-black">*</span>
            </div>
          </div>
        </div>
      </header>

      {/* Grid Layout for Skills & Projects */}
      <div className="grid grid-cols-1 md:grid-cols-12 divide-y-4 md:divide-y-0 md:divide-x-4 divide-black">
        
        {/* Left Column: Skills */}
        <aside className="col-span-1 md:col-span-4 bg-[#00ff00] border-b-4 md:border-b-0 border-black relative overflow-hidden">
          <div className="p-8 md:p-12 relative z-10">
            <h2 className="text-5xl font-black uppercase mb-12 flex items-center gap-4 text-black bg-white inline-block px-4 py-2 border-4 border-black shadow-[6px_6px_0px_0px_#000000]">
              Stack
            </h2>
            <div className="flex flex-wrap gap-4">
              {data.skills.map((skill, i) => (
                <span key={i} className="border-4 border-black bg-white px-4 py-2 text-lg font-black uppercase hover:bg-[#ff00ff] hover:text-white hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#000000] transition-all cursor-crosshair">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Column: Projects & Experience */}
        <main className="col-span-1 md:col-span-8 flex flex-col divide-y-4 divide-black bg-white">
          
          {/* Projects */}
          <section id="projects" className="p-8 md:p-12">
            <h2 className="text-4xl sm:text-6xl font-black uppercase mb-12 text-transparent" style={{ WebkitTextStroke: '2px black' }}>Projects_</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              {data.projects.map((proj, i) => (
                <div key={i} className="border-4 border-black p-6 hover:-translate-y-3 hover:-translate-x-3 hover:shadow-[12px_12px_0px_0px_#ff00ff] transition-all bg-[#e5e5e5] relative group cursor-pointer">
                  <div className="absolute -top-6 -right-6 w-12 h-12 bg-[#00ff00] border-4 border-black rounded-full flex items-center justify-center font-black text-xl z-10 group-hover:rotate-12 transition-transform">
                    {i+1}
                  </div>
                  <h3 className="text-3xl font-black uppercase mb-4 group-hover:text-[#ff00ff] transition-colors">{proj.title}</h3>
                  <p className="text-base font-medium mb-8 leading-snug border-b-2 border-black pb-4">{proj.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {proj.technologies.slice(0,3).map(tech => (
                      <span key={tech} className="bg-black text-white px-3 py-1 text-xs font-bold uppercase">{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="p-8 md:p-12 bg-black text-white">
            <h2 className="text-4xl sm:text-6xl font-black uppercase mb-16 inline-block bg-[#ff00ff] text-black px-6 py-2 border-4 border-[#00ff00] -rotate-2">
              Experience
            </h2>
            <div className="space-y-16">
              {data.experiences.map((exp, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-5 gap-6 group hover:bg-white hover:text-black p-6 -mx-6 transition-colors border-2 border-transparent hover:border-[#00ff00]">
                  <div className="col-span-1 font-black text-2xl uppercase tracking-widest text-[#00ff00] group-hover:text-[#ff00ff]">
                    {new Date(exp.startDate).getFullYear()} <br className="hidden md:block"/>&mdash;<br className="hidden md:block"/> {exp.current ? 'NOW' : new Date(exp.endDate).getFullYear()}
                  </div>
                  <div className="col-span-4">
                    <h3 className="text-4xl font-black uppercase mb-2">{exp.role}</h3>
                    <p className="text-xl font-bold mb-4 uppercase text-gray-400 group-hover:text-black">@ {exp.company}</p>
                    <p className="text-base font-medium leading-relaxed max-w-2xl">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </main>
      </div>

      <footer className="border-t-4 border-black bg-[#ff00ff] p-12 text-center font-black uppercase text-xl text-white">
        <div className="flex justify-center gap-8 mb-8">
          <a href={data.about.socialLinks?.github || '#'} className="hover:text-black hover:underline decoration-4 underline-offset-8">GitHub</a>
          <a href={data.about.socialLinks?.linkedin || '#'} className="hover:text-black hover:underline decoration-4 underline-offset-8">LinkedIn</a>
          <a href={`mailto:${data.about.email}`} className="hover:text-black hover:underline decoration-4 underline-offset-8">Email</a>
        </div>
        <p className="border-4 border-black inline-block px-8 py-4 bg-black text-[#00ff00]">
          INIT {new Date().getFullYear()} // {data.about.name} // NO RIGHTS RESERVED.
        </p>
      </footer>

      {/* Marquee Keyframes needed in JS since Tailwind arbitrary keyframes are clunky in v4 without index.css updates */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
};

export default HomeBrutalist;
