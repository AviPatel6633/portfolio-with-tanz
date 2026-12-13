import { useRef, useState } from 'react';
import axiosClient, { assetUrl, getErrorMessage } from '../../api/axiosClient';
import { useToast } from './Toast';

/**
 * Upload a file to the API (POST /uploads) and get its URL back.
 * Also allows pasting a URL by hand. `kind` = "image" | "pdf".
 */
const FileUpload = ({ label, value, onChange, kind = 'image', hint }) => {
  const input = useRef(null);
  const toast = useToast();
  const [uploading, setUploading] = useState(false);

  const accept = kind === 'pdf' ? 'application/pdf' : 'image/png,image/jpeg,image/webp,image/gif';

  const upload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await axiosClient.post('/uploads', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      onChange(res.data.data.url);
      toast.success('File uploaded');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Upload failed'));
    } finally {
      setUploading(false);
    }
  };

  const url = assetUrl(value);

  return (
    <div>
      <label className="block font-bold uppercase mb-2">{label}</label>
      <div className="flex flex-col sm:flex-row gap-3 items-stretch">
        {kind === 'image' && (
          <div className="w-20 h-20 shrink-0 border-4 border-black bg-[#e5e5e5] flex items-center justify-center overflow-hidden">
            {url ? <img src={url} alt="" className="w-full h-full object-cover" /> : <span className="text-xs font-black">NONE</span>}
          </div>
        )}
        <div className="flex-1 flex flex-col gap-2">
          <input
            type="text"
            className="w-full border-4 border-black bg-[#e5e5e5] p-2 font-bold outline-none focus:bg-white"
            placeholder="https://… or upload a file"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => input.current?.click()}
              disabled={uploading}
              className="border-4 border-black bg-black text-white px-4 py-1 font-black uppercase text-sm hover:bg-[#ff00ff] disabled:opacity-50"
            >
              {uploading ? 'Uploading…' : 'Upload'}
            </button>
            {value && (
              <>
                <a href={url} target="_blank" rel="noopener noreferrer" className="border-4 border-black bg-white px-4 py-1 font-black uppercase text-sm hover:bg-[#00ff00]">
                  View
                </a>
                <button type="button" onClick={() => onChange('')} className="border-4 border-black bg-white px-4 py-1 font-black uppercase text-sm hover:bg-red-500 hover:text-white">
                  Remove
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      {hint && <p className="mt-1 text-xs font-bold text-gray-500">{hint}</p>}
      <input ref={input} type="file" accept={accept} className="hidden" onChange={upload} />
    </div>
  );
};

export default FileUpload;
