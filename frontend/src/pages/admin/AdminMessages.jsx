import React, { useState, useEffect } from 'react';
import axiosClient from '../../api/axiosClient';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      const res = await axiosClient.get('/messages');
      setMessages(res.data.data || []);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => { fetchMessages(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("CRITICAL WARNING: Delete this message?")) {
      try { await axiosClient.delete(`/messages/${id}`); fetchMessages(); } catch (err) { console.error(err); }
    }
  };

  if (loading) return <div className="font-mono font-black text-2xl uppercase animate-pulse">Loading_Data...</div>;

  return (
    <div className="font-mono text-black">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 border-l-8 border-[#00ff00] pl-6 py-2 bg-white border-y-4 border-r-4 border-black">
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">Messages / Leads</h1>
        <div className="bg-black text-[#00ff00] px-4 py-2 font-black border-4 border-black shadow-[4px_4px_0px_0px_#ff00ff]">
          TOTAL: {messages.length}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {messages.length === 0 ? (
          <div className="bg-white border-4 border-black p-10 text-center font-black text-xl uppercase shadow-[8px_8px_0px_0px_#000000]">
            NO_MESSAGES_FOUND
          </div>
        ) : (
          messages.map(msg => (
            <div key={msg._id} className="bg-white border-4 border-black p-0 hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[12px_12px_0px_0px_#000000] transition-all group flex flex-col md:flex-row relative">
              <div className="bg-[#ff00ff] border-b-4 md:border-b-0 md:border-r-4 border-black p-6 w-full md:w-1/3 shrink-0 group-hover:bg-black group-hover:text-[#00ff00] transition-colors">
                <h3 className="text-2xl font-black uppercase mb-2 break-all">{msg.name}</h3>
                <p className="font-bold border-b-2 border-black group-hover:border-[#00ff00] pb-2 mb-2 break-all">{msg.email}</p>
                {msg.mobile && <p className="font-bold mb-1 uppercase">Mobile: {msg.mobile}</p>}
                {msg.address && <p className="font-bold uppercase text-sm">Address: {msg.address}</p>}
                <p className="font-bold text-xs mt-4 opacity-70">{new Date(msg.createdAt).toLocaleString()}</p>
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between bg-[#e5e5e5] group-hover:bg-[#00ff00] transition-colors">
                <div className="mb-6">
                  <p className="text-xs font-black uppercase mb-2 bg-black text-white inline-block px-2 py-1">Message:</p>
                  <p className="font-medium text-lg leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                </div>
                <div className="flex justify-end pt-4 border-t-4 border-black border-dashed">
                  <button onClick={() => handleDelete(msg._id)} className="border-4 border-black bg-white text-red-600 px-6 py-2 font-black uppercase hover:bg-red-600 hover:text-white shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all group-hover:animate-admin-shake">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminMessages;
