import React, { useState, useEffect } from 'react';
import axiosClient from '../../api/axiosClient';

const AdminSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: '', name: '', category: '', proficiency: '' });

  const fetchSkills = async () => {
    try {
      const res = await axiosClient.get('/skills');
      setSkills(res.data.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => { fetchSkills(); }, []);

  const handleEdit = (skill) => {
    setFormData({ id: skill._id, name: skill.name, category: skill.category, proficiency: skill.proficiency });
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("CRITICAL WARNING: Purge this skill?")) {
      try { await axiosClient.delete(`/skills/${id}`); fetchSkills(); } catch (err) { console.error(err); }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { name: formData.name, category: formData.category, proficiency: Number(formData.proficiency) };
    try {
      if (formData.id) await axiosClient.put(`/skills/${formData.id}`, payload);
      else await axiosClient.post('/skills', payload);
      setIsEditing(false);
      setFormData({ id: '', name: '', category: '', proficiency: '' });
      fetchSkills();
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="font-mono font-black text-2xl uppercase animate-pulse">Loading_Data...</div>;

  return (
    <div className="font-mono text-black">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 border-l-8 border-[#00ff00] pl-6 py-2 bg-white border-y-4 border-r-4 border-black">
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">Skills</h1>
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="border-4 border-black bg-[#ff00ff] text-white hover:bg-black px-6 py-2 font-black uppercase shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all">
            + Add Skill
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="bg-white border-4 border-black p-6 sm:p-10 mb-8 shadow-[8px_8px_0px_0px_#00ff00] max-w-2xl">
          <h2 className="text-3xl font-black uppercase mb-8 border-b-4 border-black pb-4">
            {formData.id ? 'Edit Skill' : 'Add New Skill'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block font-bold uppercase mb-2">Name</label>
              <input type="text" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            </div>
            <div>
              <label className="block font-bold uppercase mb-2">Category (Frontend, Backend)</label>
              <input type="text" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required />
            </div>
            <div>
              <label className="block font-bold uppercase mb-2">Proficiency (0-100)</label>
              <input type="number" min="0" max="100" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all" value={formData.proficiency} onChange={e => setFormData({...formData, proficiency: e.target.value})} required />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t-4 border-black mt-8">
              <button type="submit" className="border-4 border-black bg-[#00ff00] px-8 py-3 font-black uppercase hover:bg-[#ff00ff] hover:text-white shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all flex-1">
                Save
              </button>
              <button type="button" onClick={() => { setIsEditing(false); setFormData({ id: '', name: '', category: '', proficiency: '' }); }} className="border-4 border-black bg-white hover:bg-black hover:text-white px-8 py-3 font-black uppercase shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all sm:flex-none">
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map(skill => (
            <div key={skill._id} className="bg-white border-4 border-black p-4 flex justify-between items-center group hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all">
              <div>
                <h3 className="font-black uppercase text-xl">{skill.name}</h3>
                <p className="text-sm font-bold bg-[#e5e5e5] inline-block px-2 border-2 border-black mt-1">
                  {skill.category} / {skill.proficiency}%
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <button onClick={() => handleEdit(skill)} className="p-2 border-2 border-transparent group-hover:border-black hover:bg-[#00ff00] transition-colors" title="Edit">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                </button>
                <button onClick={() => handleDelete(skill._id)} className="p-2 border-2 border-transparent group-hover:border-black hover:bg-red-500 hover:text-white transition-colors" title="Delete">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminSkills;
