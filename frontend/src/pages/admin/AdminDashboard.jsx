import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const StatCard = ({ title, value, link, colorClass }) => (
  <Link to={link} className={`border-4 border-black ${colorClass} p-6 hover:-translate-y-4 hover:-translate-x-4 hover:shadow-[12px_12px_0px_0px_#ff00ff] transition-all block group relative overflow-hidden hover:rotate-2`}>
    <div className="absolute -right-8 -top-8 w-32 h-32 bg-transparent border-8 border-black border-dashed rounded-full flex items-center justify-center opacity-30 group-hover:rotate-[360deg] transition-transform duration-[2s] pointer-events-none">
      <div className="w-12 h-12 border-8 border-black rounded-sm group-hover:-rotate-[720deg] transition-transform duration-[3s]"></div>
    </div>
    
    <div className="relative z-10">
      <p className="text-lg font-black uppercase mb-2 border-b-4 border-black inline-block pb-1 bg-white px-2 group-hover:bg-black group-hover:text-white transition-colors">{title}</p>
      <h3 className="text-6xl font-black tracking-tighter text-black bg-white inline-block px-2 border-4 border-black shadow-[4px_4px_0px_0px_#000000]">{value !== null ? value : '...'}</h3>
    </div>
    <div className="mt-8 font-black uppercase bg-black text-white px-4 py-2 inline-flex items-center gap-2 group-hover:bg-[#00ff00] group-hover:text-black border-4 border-transparent group-hover:border-black transition-colors shadow-[4px_4px_0px_0px_#000000] group-hover:animate-admin-shake">
      Manage {title} &rarr;
    </div>
  </Link>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState({ projects: null, skills: null, experiences: null, unread: null });
  const [hasAbout, setHasAbout] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projRes, skillRes, expRes, msgRes, aboutRes] = await Promise.all([
          axiosClient.get('/projects'),
          axiosClient.get('/skills'),
          axiosClient.get('/experiences'),
          axiosClient.get('/messages'),
          axiosClient.get('/about'),
        ]);

        setStats({
          projects: projRes.data.data.length,
          skills: skillRes.data.data.length,
          experiences: expRes.data.data.length,
          unread: msgRes.data.data.filter((m) => !m.isRead).length,
        });
        setHasAbout(aboutRes.data.data.length > 0);
      } catch (err) {
        console.error("Error fetching stats", err);
      }
    };
    
    fetchStats();
  }, []);

  return (
    <div className="font-mono text-black">
      <div className="mb-10 border-l-8 border-[#00ff00] pl-6 py-2 bg-white border-y-4 border-r-4 border-black">
        <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight mb-2">Dashboard</h1>
        <p className="font-bold uppercase text-gray-500 tracking-widest">System Status: Online</p>
      </div>

      {!hasAbout && (
        <Link to="/admin/about" className="block mb-10 p-6 border-4 border-black bg-yellow-300 font-black uppercase text-xl shadow-[6px_6px_0px_0px_#000000] hover:-translate-y-1">
          ⚠ Your public site is hidden until you fill in About Me. Set it up now →
        </Link>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard title="Projects" value={stats.projects} link="/admin/projects" colorClass="bg-white" />
        <StatCard title="Skills" value={stats.skills} link="/admin/skills" colorClass="bg-[#00ff00]" />
        <StatCard title="Experiences" value={stats.experiences} link="/admin/experiences" colorClass="bg-[#ff00ff] text-white" />
        <StatCard title="Unread" value={stats.unread} link="/admin/messages" colorClass="bg-yellow-300" />
      </div>

      <div className="mt-16 bg-[#ff00ff] border-8 border-black p-8 shadow-[12px_12px_0px_0px_#00ff00] transform -rotate-1 hover:rotate-0 transition-transform">
        <h3 className="text-4xl font-black uppercase mb-8 border-b-8 border-black pb-4 text-black bg-white inline-block px-4">Quick Actions</h3>
        <div className="flex flex-col sm:flex-row flex-wrap gap-6">
          <Link to="/admin/projects" className="flex-1 text-center px-6 py-6 border-4 border-black font-black text-xl uppercase bg-[#00ff00] hover:bg-black hover:text-[#00ff00] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[8px_8px_0px_0px_#000000] transition-all whitespace-nowrap hover:animate-admin-shake">
            + New Project
          </Link>
          <Link to="/admin/skills" className="flex-1 text-center px-6 py-6 border-4 border-black font-black text-xl uppercase bg-[#00ff00] hover:bg-black hover:text-[#00ff00] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[8px_8px_0px_0px_#000000] transition-all whitespace-nowrap hover:animate-admin-shake">
            + New Skill
          </Link>
          <Link to="/admin/about" className="flex-1 text-center px-6 py-6 border-4 border-black font-black text-xl uppercase bg-[#00ff00] hover:bg-black hover:text-[#00ff00] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[8px_8px_0px_0px_#000000] transition-all whitespace-nowrap hover:animate-admin-shake">
            Update Bio
          </Link>
          <Link to="/admin/settings" className="flex-1 text-center px-6 py-6 border-4 border-black font-black text-xl uppercase bg-[#00ff00] hover:bg-black hover:text-[#00ff00] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[8px_8px_0px_0px_#000000] transition-all whitespace-nowrap hover:animate-admin-shake">
            Change Theme
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
