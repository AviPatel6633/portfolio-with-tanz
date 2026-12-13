import { useState } from 'react';
import axiosClient, { getErrorMessage } from '../../api/axiosClient';
import { useAdminResource } from '../../hooks/useAdminResource';
import { useToast } from '../../components/admin/Toast';
import { EmptyState, Loading, PageHeader } from '../../components/admin/fields';

const AdminMessages = () => {
  const toast = useToast();
  const { items: messages, setItems, loading, remove } = useAdminResource('/messages', 'Message');
  const [filter, setFilter] = useState('all');

  const setRead = async (msg, isRead) => {
    try {
      await axiosClient.patch(`/messages/${msg._id}/read`, { isRead });
      setItems((list) => list.map((m) => (m._id === msg._id ? { ...m, isRead } : m)));
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (loading) return <Loading />;

  const unread = messages.filter((m) => !m.isRead).length;
  const shown = filter === 'unread' ? messages.filter((m) => !m.isRead) : messages;

  return (
    <div className="font-mono text-black">
      <PageHeader
        title="Messages / Leads"
        accent="#00ff00"
        action={
          <div className="flex gap-2">
            {['all', 'unread'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`border-4 border-black px-4 py-2 font-black uppercase ${filter === f ? 'bg-black text-[#00ff00]' : 'bg-white hover:bg-[#e5e5e5]'}`}
              >
                {f === 'all' ? `All (${messages.length})` : `Unread (${unread})`}
              </button>
            ))}
          </div>
        }
      />

      {shown.length === 0 ? (
        <EmptyState>{filter === 'unread' ? 'Inbox zero. No unread messages.' : 'No messages yet.'}</EmptyState>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {shown.map((msg) => (
            <div key={msg._id} className={`bg-white border-4 border-black flex flex-col md:flex-row relative transition-all ${msg.isRead ? 'opacity-80' : 'shadow-[8px_8px_0px_0px_#ff00ff]'}`}>
              {!msg.isRead && <span className="absolute -top-3 -left-3 bg-[#ff00ff] text-white border-2 border-black px-2 text-xs font-black uppercase">New</span>}
              <div className={`border-b-4 md:border-b-0 md:border-r-4 border-black p-6 w-full md:w-1/3 shrink-0 ${msg.isRead ? 'bg-[#e5e5e5]' : 'bg-[#00ff00]'}`}>
                <h3 className="text-2xl font-black uppercase mb-2 break-all">{msg.name}</h3>
                <a href={`mailto:${msg.email}`} className="block font-bold border-b-2 border-black pb-2 mb-2 break-all hover:underline">{msg.email}</a>
                {msg.mobile && <p className="font-bold mb-1">Phone: {msg.mobile}</p>}
                {msg.address && <p className="font-bold text-sm">Address: {msg.address}</p>}
                <p className="font-bold text-xs mt-4 opacity-70">{new Date(msg.createdAt).toLocaleString()}</p>
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div className="mb-6">
                  {msg.subject && <p className="font-black uppercase mb-2">{msg.subject}</p>}
                  <p className="font-medium text-lg leading-relaxed whitespace-pre-wrap break-words">{msg.message}</p>
                </div>
                <div className="flex flex-wrap justify-end gap-3 pt-4 border-t-4 border-black border-dashed">
                  <a
                    href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject || 'Your message'}`)}`}
                    onClick={() => !msg.isRead && setRead(msg, true)}
                    className="border-4 border-black bg-black text-white px-5 py-2 font-black uppercase hover:bg-[#ff00ff]"
                  >
                    Reply
                  </a>
                  <button onClick={() => setRead(msg, !msg.isRead)} className="border-4 border-black bg-white px-5 py-2 font-black uppercase hover:bg-[#00ff00]">
                    Mark {msg.isRead ? 'Unread' : 'Read'}
                  </button>
                  <button onClick={() => remove(msg._id)} className="border-4 border-black bg-white text-red-600 px-5 py-2 font-black uppercase hover:bg-red-600 hover:text-white">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminMessages;
