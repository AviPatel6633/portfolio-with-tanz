import React, { useState, useEffect } from 'react';
import axiosClient from '../../api/axiosClient';

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: '', title: '', description: '', technologies: '' });

  const fetchProjects = async () => {
    try {
      const res = await axiosClient.get('/projects');
      setProjects(res.data.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleEdit = (project) => {
    setFormData({
      id: project._id, title: project.title, description: project.description,
      technologies: project.technologies.join(', ')
    });
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("CRITICAL WARNING: Delete this project?")) {
      try { await axiosClient.delete(`/projects/${id}`); fetchProjects(); } catch (err) { console.error(err); }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: formData.title, description: formData.description,
      technologies: formData.technologies.split(',').map(t => t.trim())
    };
    try {
      if (formData.id) await axiosClient.put(`/projects/${formData.id}`, payload);
      else await axiosClient.post('/projects', payload);
      setIsEditing(false);
      setFormData({ id: '', title: '', description: '', technologies: '' });
      fetchProjects();
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="font-mono font-black text-2xl uppercase animate-pulse">Loading_Data...</div>;

  return (
    <div className="font-mono text-black">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 border-l-8 border-[#ff00ff] pl-6 py-2 bg-white border-y-4 border-r-4 border-black">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">Projects</h1>
        </div>
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="border-4 border-black bg-[#00ff00] hover:bg-[#ff00ff] hover:text-white px-6 py-2 font-black uppercase shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all">
            + Add Project
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="bg-white border-4 border-black p-6 sm:p-10 mb-8 shadow-[8px_8px_0px_0px_#ff00ff]">
          <h2 className="text-3xl font-black uppercase mb-8 border-b-4 border-black pb-4">
            {formData.id ? 'Edit Project' : 'Add New Project'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="group">
              <label className="block font-black uppercase mb-2 group-hover:text-[#ff00ff] transition-colors">Project Title</label>
              <input type="text" className="w-full border-4 border-black bg-[#e5e5e5] p-4 font-bold outline-none focus:bg-white focus:shadow-[8px_8px_0px_0px_#00ff00] focus:-translate-y-1 focus:-translate-x-1 transition-all" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
            </div>
            <div className="group">
              <label className="block font-black uppercase mb-2 group-hover:text-[#ff00ff] transition-colors">Description</label>
              <textarea rows="4" className="w-full border-4 border-black bg-[#e5e5e5] p-4 font-bold outline-none focus:bg-white focus:shadow-[8px_8px_0px_0px_#00ff00] focus:-translate-y-1 focus:-translate-x-1 transition-all" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
            </div>
            <div className="group">
              <label className="block font-black uppercase mb-2 group-hover:text-[#ff00ff] transition-colors">Technologies (comma separated)</label>
              <input type="text" className="w-full border-4 border-black bg-[#e5e5e5] p-4 font-bold outline-none focus:bg-white focus:shadow-[8px_8px_0px_0px_#00ff00] focus:-translate-y-1 focus:-translate-x-1 transition-all" value={formData.technologies} onChange={e => setFormData({...formData, technologies: e.target.value})} required />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 pt-6 border-t-8 border-black mt-8">
              <button type="submit" className="border-4 border-black bg-[#00ff00] px-8 py-4 font-black text-xl uppercase hover:bg-black hover:text-[#00ff00] shadow-[8px_8px_0px_0px_#000000] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[12px_12px_0px_0px_#ff00ff] transition-all flex-1 hover:animate-admin-shake">
                Save Project
              </button>
              <button type="button" onClick={() => { setIsEditing(false); setFormData({ id: '', title: '', description: '', technologies: '' }); }} className="border-4 border-black bg-white hover:bg-red-500 hover:text-white px-8 py-4 font-black text-xl uppercase shadow-[8px_8px_0px_0px_#000000] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[12px_12px_0px_0px_#000000] transition-all sm:flex-none">
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map(proj => (
            <div key={proj._id} className="bg-white border-4 border-black p-6 hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[8px_8px_0px_0px_#000000] transition-all group flex flex-col h-full relative">
              <div className="absolute top-4 right-4 w-4 h-4 bg-[#ff00ff] border-2 border-black rounded-full animate-pulse"></div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-black uppercase mb-4 pr-6">{proj.title}</h3>
                <p className="font-medium text-gray-700 mb-6 border-l-4 border-[#00ff00] pl-4">{proj.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {proj.technologies.map(t => (
                    <span key={t} className="px-2 py-1 bg-black text-white text-xs font-bold uppercase">{t}</span>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t-4 border-black mt-auto">
                <button onClick={() => handleEdit(proj)} className="flex-1 border-4 border-black bg-[#e5e5e5] px-4 py-2 font-black uppercase hover:bg-[#00ff00] hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#000000] transition-all">
                  Edit
                </button>
                <button onClick={() => handleDelete(proj._id)} className="flex-1 border-4 border-black bg-white text-red-600 hover:text-white px-4 py-2 font-black uppercase hover:bg-red-600 hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#000000] transition-all">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
