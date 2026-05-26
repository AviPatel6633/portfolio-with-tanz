import React, { useEffect, useState } from 'react';
import axiosClient from '../../api/axiosClient';
import { Link, useNavigate } from 'react-router-dom';

const HomeBrutalist = () => {
  const [data, setData] = useState({ about: null, projects: [], skills: [], experiences: [] });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // Contact Form State
  const [contactData, setContactData] = useState({ name: '', email: '', mobile: '', address: '', message: '' });
  const [contactStatus, setContactStatus] = useState('');
  const navigate = useNavigate();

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

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus('SENDING...');
    try {
      await axiosClient.post('/messages', contactData);
      setContactStatus('MESSAGE_SENT');
      setContactData({ name: '', email: '', mobile: '', address: '', message: '' });
      setTimeout(() => navigate('/thank-you'), 1000); // Redirect after short delay
    } catch (err) {
      setContactStatus('ERROR_SENDING');
      setTimeout(() => setContactStatus(''), 3000);
    }
  };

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
          <a href="#contact" className="hover:bg-black hover:text-white px-2 py-1 transition-all">Contact</a>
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
          <div className="inline-block border-4 border-black px-4 py-2 mb-8 bg-[#ff00ff] text-white font-black uppercase text-sm tracking-widest shadow-[6px_6px_0px_0px_#000000] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[10px_10px_0px_0px_#000000] transition-all cursor-crosshair animate-brutal-pop" style={{animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards'}}>
            {data.about.title}
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-[8rem] font-black uppercase leading-[0.9] tracking-tighter mb-10 mix-blend-exclusion break-words animate-brutal-slide-up" style={{opacity: 0, animationFillMode: 'forwards'}}>
            {data.about.name.split(' ')[0]}<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-black inline-block hover:animate-brutal-shake" style={{ WebkitTextStroke: 'max(1px, 0.05em) black' }}>{data.about.name.split(' ').slice(1).join(' ')} .</span>
          </h1>
          <div className="flex flex-col md:flex-row gap-8 items-start animate-brutal-slide-up" style={{animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards'}}>
            <p className="text-xl md:text-3xl max-w-2xl font-bold border-l-8 border-[#00ff00] pl-6 py-2 leading-tight uppercase hover:bg-black hover:text-white transition-colors duration-300">
              {data.about.bio}
            </p>
            <div className="w-24 h-24 border-8 border-black flex items-center justify-center animate-[spin_10s_linear_infinite] rounded-full bg-white shrink-0 hover:bg-[#ff00ff] hover:text-white transition-colors cursor-crosshair">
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
            <h2 className="text-5xl font-black uppercase mb-12 flex items-center gap-4 text-black bg-white inline-block px-4 py-2 border-4 border-black shadow-[6px_6px_0px_0px_#000000] hover:skew-y-3 hover:-skew-x-3 transition-transform">
              Stack
            </h2>
            <div className="flex flex-wrap gap-4">
              {data.skills.map((skill, i) => (
                <span key={i} className="border-4 border-black bg-white px-4 py-2 text-lg font-black uppercase hover:bg-[#ff00ff] hover:text-white hover:-translate-y-2 hover:-translate-x-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all cursor-crosshair hover:rotate-3">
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
            <h2 className="text-4xl sm:text-6xl font-black uppercase mb-12 text-transparent hover:animate-brutal-shake cursor-crosshair" style={{ WebkitTextStroke: '2px black' }}>Projects_</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              {data.projects.map((proj, i) => (
                <div key={i} className="border-4 border-black p-6 hover:-translate-y-4 hover:-translate-x-4 hover:shadow-[16px_16px_0px_0px_#ff00ff] transition-all bg-[#e5e5e5] relative group cursor-pointer hover:bg-white hover:-rotate-1">
                  <div className="absolute -top-6 -right-6 w-12 h-12 bg-[#00ff00] border-4 border-black rounded-full flex items-center justify-center font-black text-xl z-10 group-hover:-rotate-[360deg] transition-transform duration-700 shadow-[4px_4px_0px_0px_#000000]">
                    {i+1}
                  </div>
                  <h3 className="text-3xl font-black uppercase mb-4 group-hover:text-[#ff00ff] transition-colors">{proj.title}</h3>
                  <p className="text-base font-medium mb-8 leading-snug border-b-2 border-black pb-4 group-hover:bg-black group-hover:text-white transition-colors p-2">{proj.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {proj.technologies.slice(0,3).map(tech => (
                      <span key={tech} className="bg-black text-[#00ff00] border-2 border-black group-hover:bg-[#ff00ff] group-hover:text-black group-hover:shadow-[2px_2px_0px_0px_#000000] px-3 py-1 text-xs font-bold uppercase transition-all">{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="experience" className="p-8 md:p-12 bg-black text-white overflow-hidden relative">
            <h2 className="text-4xl sm:text-6xl font-black uppercase mb-16 inline-block bg-[#ff00ff] text-black px-6 py-2 border-4 border-[#00ff00] -rotate-2 hover:rotate-2 hover:scale-110 transition-transform cursor-crosshair relative z-10">
              Experience
            </h2>
            <div className="space-y-16 relative z-10">
              {data.experiences.map((exp, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-5 gap-6 group hover:bg-[#00ff00] hover:text-black p-6 -mx-6 transition-all border-4 border-transparent hover:border-[#ff00ff] hover:shadow-[16px_16px_0px_0px_#ff00ff] hover:-translate-y-2 hover:-translate-x-2">
                  <div className="col-span-1 font-black text-2xl uppercase tracking-widest text-[#00ff00] group-hover:text-black">
                    {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase()} <br className="hidden md:block"/>&mdash;<br className="hidden md:block"/> {exp.current ? 'NOW' : new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase()}
                  </div>
                  <div className="col-span-4">
                    <h3 className="text-4xl font-black uppercase mb-2 group-hover:underline decoration-4 underline-offset-4">{exp.role}</h3>
                    <p className="text-xl font-bold mb-4 uppercase text-gray-400 group-hover:text-black group-hover:bg-white inline-block px-2 py-1 border-2 border-transparent group-hover:border-black transition-all">@ {exp.company}</p>
                    <p className="text-base font-bold leading-relaxed max-w-2xl border-l-4 border-transparent group-hover:border-black pl-4">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Giant spinning decoration */}
            <div className="absolute -bottom-20 -right-20 text-[20rem] text-[#00ff00] opacity-10 font-black pointer-events-none animate-[spin_20s_linear_infinite]">
              +
            </div>
          </section>

          {/* Contact Form */}
          <section id="contact" className="p-8 md:p-12 bg-white relative">
            <h2 className="text-4xl sm:text-6xl font-black uppercase mb-12 inline-block bg-black text-white px-6 py-2 border-4 border-black hover:animate-brutal-shake cursor-crosshair">
              Contact_Me
            </h2>
            
            {contactStatus && (
              <div className={`p-4 mb-8 border-4 border-black font-black uppercase text-xl shadow-[6px_6px_0px_0px_#000000] ${
                contactStatus === 'MESSAGE_SENT' ? 'bg-[#00ff00] text-black' : 
                contactStatus === 'ERROR_SENDING' ? 'bg-red-500 text-white animate-pulse' : 
                'bg-[#ff00ff] text-white animate-pulse'
              }`}>
                [SYS_MSG]: {contactStatus}
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="space-y-6 max-w-3xl border-4 border-black p-6 sm:p-10 bg-[#e5e5e5] shadow-[12px_12px_0px_0px_#000000] hover:shadow-[16px_16px_0px_0px_#ff00ff] transition-shadow">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label className="block font-black uppercase mb-2 group-hover:text-[#ff00ff] transition-colors">Name *</label>
                  <input type="text" className="w-full border-4 border-black bg-white p-4 font-bold outline-none focus:bg-[#00ff00] focus:shadow-[6px_6px_0px_0px_#000000] focus:-translate-y-1 focus:-translate-x-1 transition-all" placeholder="YOUR NAME" required value={contactData.name} onChange={e => setContactData({...contactData, name: e.target.value})} />
                </div>
                <div className="group">
                  <label className="block font-black uppercase mb-2 group-hover:text-[#ff00ff] transition-colors">Email *</label>
                  <input type="email" className="w-full border-4 border-black bg-white p-4 font-bold outline-none focus:bg-[#00ff00] focus:shadow-[6px_6px_0px_0px_#000000] focus:-translate-y-1 focus:-translate-x-1 transition-all" placeholder="YOUR EMAIL" required value={contactData.email} onChange={e => setContactData({...contactData, email: e.target.value})} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label className="block font-black uppercase mb-2 group-hover:text-[#ff00ff] transition-colors">Mobile No</label>
                  <input type="tel" className="w-full border-4 border-black bg-white p-4 font-bold outline-none focus:bg-[#00ff00] focus:shadow-[6px_6px_0px_0px_#000000] focus:-translate-y-1 focus:-translate-x-1 transition-all" placeholder="OPTIONAL" value={contactData.mobile} onChange={e => setContactData({...contactData, mobile: e.target.value})} />
                </div>
                <div className="group">
                  <label className="block font-black uppercase mb-2 group-hover:text-[#ff00ff] transition-colors">Address</label>
                  <input type="text" className="w-full border-4 border-black bg-white p-4 font-bold outline-none focus:bg-[#00ff00] focus:shadow-[6px_6px_0px_0px_#000000] focus:-translate-y-1 focus:-translate-x-1 transition-all" placeholder="OPTIONAL" value={contactData.address} onChange={e => setContactData({...contactData, address: e.target.value})} />
                </div>
              </div>

              <div className="group">
                <label className="block font-black uppercase mb-2 group-hover:text-[#ff00ff] transition-colors">Message *</label>
                <textarea rows="5" className="w-full border-4 border-black bg-white p-4 font-bold outline-none focus:bg-[#00ff00] focus:shadow-[6px_6px_0px_0px_#000000] focus:-translate-y-1 focus:-translate-x-1 transition-all" placeholder="ENTER MESSAGE..." required value={contactData.message} onChange={e => setContactData({...contactData, message: e.target.value})}></textarea>
              </div>

              <button type="submit" className="w-full border-4 border-black bg-black text-[#00ff00] px-8 py-5 font-black text-2xl uppercase hover:bg-[#ff00ff] hover:text-white shadow-[8px_8px_0px_0px_#00ff00] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[16px_16px_0px_0px_#000000] transition-all group hover:animate-admin-shake">
                Submit_Form <span className="inline-block group-hover:translate-x-4 transition-transform">&rarr;</span>
              </button>
            </form>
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
        @keyframes brutal-slide-up {
          0% { transform: translateY(100px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes brutal-pop {
          0% { transform: scale(0); opacity: 0; }
          80% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes brutal-shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px) rotate(-1deg); }
          20%, 40%, 60%, 80% { transform: translateX(4px) rotate(1deg); }
        }
        .animate-brutal-slide-up {
          animation: brutal-slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .animate-brutal-pop {
          animation: brutal-pop 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .animate-brutal-shake {
          animation: brutal-shake 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
      `}} />
    </div>
  );
};

export default HomeBrutalist;
