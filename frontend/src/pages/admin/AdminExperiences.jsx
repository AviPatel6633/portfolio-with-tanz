import React, { useState, useEffect } from 'react';
import axiosClient from '../../api/axiosClient';

const AdminExperiences = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: '', company: '', role: '', description: '', startDate: '', endDate: '', current: false });

  const fetchExperiences = async () => {
    try {
      const res = await axiosClient.get('/experiences');
      setExperiences(res.data.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => { fetchExperiences(); }, []);

  const handleEdit = (exp) => {
    setFormData({
      id: exp._id, company: exp.company, role: exp.role, description: exp.description,
      startDate: exp.startDate.split('T')[0], endDate: exp.endDate ? exp.endDate.split('T')[0] : '', current: exp.current
    });
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("CRITICAL WARNING: Erase this record?")) {
      try { await axiosClient.delete(`/experiences/${id}`); fetchExperiences(); } catch (err) { console.error(err); }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...formData };
    if (payload.current) payload.endDate = null;
    
    try {
      if (formData.id) await axiosClient.put(`/experiences/${formData.id}`, payload);
      else await axiosClient.post('/experiences', payload);
      setIsEditing(false);
      setFormData({ id: '', company: '', role: '', description: '', startDate: '', endDate: '', current: false });
      fetchExperiences();
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="font-mono font-black text-2xl uppercase animate-pulse">Loading_Data...</div>;

  return (
    <div className="font-mono text-black">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 border-l-8 border-black pl-6 py-2 bg-[#00ff00] border-y-4 border-r-4 border-black">
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">Experiences</h1>
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="border-4 border-black bg-white hover:bg-[#ff00ff] hover:text-white px-6 py-2 font-black uppercase shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all">
            + Add Experience
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="bg-white border-4 border-black p-6 sm:p-10 mb-8 shadow-[8px_8px_0px_0px_#00ff00]">
          <h2 className="text-3xl font-black uppercase mb-8 border-b-4 border-black pb-4">
            {formData.id ? 'Edit Experience' : 'Add New Experience'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-bold uppercase mb-2">Company</label>
                <input type="text" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} required />
              </div>
              <div>
                <label className="block font-bold uppercase mb-2">Role</label>
                <input type="text" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <div>
                <label className="block font-bold uppercase mb-2">Start Date</label>
                <input type="date" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} required />
              </div>
              <div>
                <label className="block font-bold uppercase mb-2">End Date</label>
                <input type="date" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all disabled:opacity-50" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} disabled={formData.current} required={!formData.current} />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-3 cursor-pointer p-4 border-4 border-black bg-[#e5e5e5] hover:bg-black hover:text-white transition-colors w-fit">
                <input type="checkbox" className="w-6 h-6 border-4 border-black bg-white appearance-none checked:bg-[#00ff00] checked:border-white transition-colors" checked={formData.current} onChange={e => setFormData({...formData, current: e.target.checked})} />
                <span className="font-black uppercase">Currently Working Here</span>
              </label>
            </div>

            <div>
              <label className="block font-bold uppercase mb-2">Description</label>
              <textarea rows="4" className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t-4 border-black mt-8">
              <button type="submit" className="border-4 border-black bg-[#00ff00] px-8 py-3 font-black uppercase hover:bg-black hover:text-[#00ff00] shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all flex-1">
                Save
              </button>
              <button type="button" onClick={() => { setIsEditing(false); setFormData({ id: '', company: '', role: '', description: '', startDate: '', endDate: '', current: false }); }} className="border-4 border-black bg-white hover:bg-red-500 hover:text-white px-8 py-3 font-black uppercase shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all sm:flex-none">
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="space-y-6">
          {experiences.map(exp => (
            <div key={exp._id} className="bg-white border-4 border-black p-6 group hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_8px_0px_0px_#000000] transition-all flex flex-col md:flex-row gap-6 items-start">
              
              <div className="w-full md:w-1/4 shrink-0 bg-black text-white p-4 border-4 border-transparent group-hover:border-[#00ff00]">
                <h3 className="font-black uppercase text-xl text-[#00ff00]">{exp.company}</h3>
                <p className="font-bold">{new Date(exp.startDate).getFullYear()} - {exp.current ? 'NOW' : new Date(exp.endDate).getFullYear()}</p>
              </div>

              <div className="flex-1">
                <h4 className="text-2xl font-black uppercase mb-2">{exp.role}</h4>
                <p className="font-medium text-gray-700">{exp.description}</p>
              </div>

              <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
                <button onClick={() => handleEdit(exp)} className="flex-1 border-4 border-black bg-[#e5e5e5] px-4 py-2 font-black uppercase hover:bg-[#ff00ff] hover:text-white hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#000000] transition-all">
                  Edit
                </button>
                <button onClick={() => handleDelete(exp._id)} className="flex-1 border-4 border-black bg-white text-red-600 px-4 py-2 font-black uppercase hover:bg-red-600 hover:text-white hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#000000] transition-all">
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

export default AdminExperiences;
