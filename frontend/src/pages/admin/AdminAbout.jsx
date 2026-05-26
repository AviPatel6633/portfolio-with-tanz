import React, { useState, useEffect } from 'react';
import axiosClient from '../../api/axiosClient';

const AdminAbout = () => {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ id: '', name: '', title: '', bio: '', email: '', github: '', linkedin: '' });
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await axiosClient.get('/about');
        if (res.data.data.length > 0) {
          const data = res.data.data[0];
          setAbout(data);
          setFormData({
            id: data._id, name: data.name, title: data.title, bio: data.bio, email: data.email,
            github: data.socialLinks?.github || '', linkedin: data.socialLinks?.linkedin || ''
          });
        }
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchAbout();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: 'Processing...', type: 'info' });
    const payload = {
      name: formData.name, title: formData.title, bio: formData.bio, email: formData.email,
      socialLinks: { github: formData.github, linkedin: formData.linkedin }
    };
    try {
      if (formData.id) await axiosClient.put(`/about/${formData.id}`, payload);
      else await axiosClient.post('/about', payload);
      setMessage({ text: 'Data Successfully Written To Master.', type: 'success' });
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    } catch (err) {
      setMessage({ text: 'Error executing query.', type: 'error' });
    }
  };

  if (loading) return <div className="font-mono font-black text-2xl uppercase animate-pulse">Loading_Data...</div>;

  return (
    <div className="font-mono text-black">
      <div className="mb-10 border-l-8 border-[#ff00ff] pl-6 py-2 bg-white border-y-4 border-r-4 border-black">
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">About Me</h1>
      </div>

      {message.text && (
        <div className={`p-4 mb-8 border-4 border-black font-black uppercase text-center shadow-[4px_4px_0px_0px_#000000] ${
          message.type === 'success' ? 'bg-[#00ff00] text-black' : message.type === 'error' ? 'bg-red-500 text-white animate-pulse' : 'bg-black text-white'
        }`}>
          [{message.type === 'success' ? 'OK' : 'SYS'}] {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white border-4 border-black p-6 sm:p-10 shadow-[8px_8px_0px_0px_#000000]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <label className="block font-bold uppercase mb-2">Name</label>
            <input type="text" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
          </div>
          <div>
            <label className="block font-bold uppercase mb-2">Title</label>
            <input type="text" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
          </div>
        </div>

        <div className="mb-8">
          <label className="block font-bold uppercase mb-2">Bio</label>
          <textarea rows="5" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all" value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 border-t-4 border-black pt-8">
          <div>
            <label className="block font-bold uppercase mb-2 text-sm">Email</label>
            <input type="email" className="w-full border-4 border-black bg-white p-2 font-bold outline-none focus:bg-[#e5e5e5]" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
          </div>
          <div>
            <label className="block font-bold uppercase mb-2 text-sm">GitHub URL</label>
            <input type="url" className="w-full border-4 border-black bg-white p-2 font-bold outline-none focus:bg-[#e5e5e5]" value={formData.github} onChange={e => setFormData({...formData, github: e.target.value})} />
          </div>
          <div>
            <label className="block font-bold uppercase mb-2 text-sm">LinkedIn URL</label>
            <input type="url" className="w-full border-4 border-black bg-white p-2 font-bold outline-none focus:bg-[#e5e5e5]" value={formData.linkedin} onChange={e => setFormData({...formData, linkedin: e.target.value})} />
          </div>
        </div>

        <button type="submit" className="w-full border-4 border-black bg-[#ff00ff] hover:bg-black hover:text-[#00ff00] text-white px-8 py-4 font-black text-xl uppercase shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#00ff00] transition-all">
          Update
        </button>
      </form>
    </div>
  );
};

export default AdminAbout;
