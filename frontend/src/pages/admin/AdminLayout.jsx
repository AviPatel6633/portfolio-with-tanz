import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const AdminLayout = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await axiosClient.post('/auth/logout');
      localStorage.removeItem('token');
      navigate('/admin/login');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const navItems = [
    { name: 'Dashboard', path: '/admin' },
    { name: 'Projects', path: '/admin/projects' },
    { name: 'Skills', path: '/admin/skills' },
    { name: 'Experiences', path: '/admin/experiences' },
    { name: 'About Me', path: '/admin/about' },
    { name: 'Messages', path: '/admin/messages' },
  ];

  return (
    <div className="min-h-screen flex bg-[#e5e5e5] text-black font-mono overflow-hidden relative selection:bg-[#ff00ff] selection:text-white cursor-crosshair">
      
      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      
      {/* Custom Cursor */}
      <div 
        className="fixed w-8 h-8 border-2 border-black bg-transparent rounded-full pointer-events-none z-[110] transition-transform duration-75 ease-out hidden md:block mix-blend-difference"
        style={{ transform: `translate(${mousePos.x - 16}px, ${mousePos.y - 16}px)` }}
      ></div>

      {/* Global Admin Keyframes */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes admin-marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
        @keyframes admin-shake { 
          0%, 100% { transform: translateX(0); } 
          25% { transform: translateX(-4px) rotate(-2deg); } 
          75% { transform: translateX(4px) rotate(2deg); } 
        }
        .hover\\:animate-admin-shake:hover { animation: admin-shake 0.3s cubic-bezier(0.36, 0.07, 0.19, 0.97) both; }
        .admin-marquee-content { display: flex; animation: admin-marquee 10s linear infinite; }
      `}} />
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:static inset-y-0 left-0 w-64 bg-white border-r-4 border-black flex flex-col z-50 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0 shadow-[8px_0px_0px_0px_#00ff00]' : '-translate-x-full md:translate-x-0 md:shadow-[4px_0px_0px_0px_#000000]'}`}>
        <div className="p-6 border-b-4 border-black flex justify-between items-center bg-[#ff00ff] text-white">
          <h1 className="text-2xl font-black uppercase tracking-tighter">SYS_ADMIN</h1>
          <button className="md:hidden border-2 border-white p-1 hover:bg-white hover:text-[#ff00ff] transition-colors" onClick={() => setIsSidebarOpen(false)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-3 overflow-y-auto bg-white">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/admin'}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 border-4 border-black font-bold uppercase transition-all duration-200 hover:animate-admin-shake ${
                  isActive 
                    ? 'bg-[#00ff00] text-black shadow-[6px_6px_0px_0px_#ff00ff] translate-x-1 -translate-y-1' 
                    : 'bg-[#e5e5e5] text-gray-600 hover:bg-black hover:text-white hover:shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t-4 border-black bg-[#e5e5e5]">
          <button 
            onClick={handleLogout}
            className="w-full px-4 py-3 border-4 border-black bg-red-500 text-white font-black uppercase hover:bg-black hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#ff00ff] transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            LOG_OUT
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative w-full bg-[#e5e5e5] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px] bg-opacity-10">
        
        <header className="h-20 bg-[#00ff00] border-b-4 border-black flex items-center justify-between px-4 md:px-8 sticky top-0 z-30 shrink-0 relative overflow-hidden">
          {/* Marquee Background inside Header */}
          <div className="absolute inset-0 pointer-events-none flex items-center opacity-30 text-4xl font-black uppercase tracking-widest text-black whitespace-nowrap overflow-hidden">
            <div className="admin-marquee-content">
              <span>&bull; SYSTEM ADMINISTRATOR &bull; AUTHORIZED PERSONNEL ONLY &bull; ROOT ACCESS GRANTED &bull; SYSTEM ADMINISTRATOR &bull; AUTHORIZED PERSONNEL ONLY &bull; ROOT ACCESS GRANTED </span>
            </div>
          </div>

          <div className="flex items-center gap-4 relative z-10">
            <button className="md:hidden border-4 border-black bg-white p-2 hover:bg-[#ff00ff] hover:text-white hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#000000] transition-all" onClick={() => setIsSidebarOpen(true)}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            </button>
            <h2 className="text-xl font-black uppercase tracking-widest hidden sm:block bg-black text-[#00ff00] px-3 py-1 border-4 border-black shadow-[4px_4px_0px_0px_#ff00ff] hover:animate-admin-shake">Admin</h2>
          </div>
          <div className="flex items-center gap-4 relative z-10">
            <a href="/" target="_blank" rel="noopener noreferrer" className="border-4 border-black bg-[#ff00ff] text-white px-4 py-2 font-bold uppercase hover:bg-black hover:text-[#00ff00] hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#000000] transition-all flex items-center gap-2">
              <span className="hidden sm:inline">LIVE_SITE</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-10 relative z-0">
          <div className="max-w-6xl mx-auto pb-12">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
