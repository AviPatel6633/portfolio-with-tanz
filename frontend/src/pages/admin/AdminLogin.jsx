import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axiosClient.post('/auth/login', { email, password });
      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        navigate('/admin');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#e5e5e5] text-black font-mono overflow-hidden p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20z' fill='%23000000' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E")` }}></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="bg-white border-4 border-black p-8 sm:p-10 shadow-[8px_8px_0px_0px_#ff00ff]">
          <div className="text-center mb-8 border-b-4 border-black pb-6">
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">SYS_ADMIN</h2>
            <p className="font-bold text-gray-500 uppercase">Authorize Access</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500 text-white font-bold border-4 border-black uppercase text-center animate-pulse">
              [!] {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block font-bold uppercase mb-2">Email_Address</label>
              <input
                type="email"
                className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#00ff00] transition-all"
                placeholder="admin@system.local"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block font-bold uppercase mb-2">Pass_Key</label>
              <input
                type="password"
                className="w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#00ff00] transition-all"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button 
              type="submit" 
              className="w-full mt-8 border-4 border-black bg-[#00ff00] hover:bg-[#ff00ff] hover:text-white p-4 font-black uppercase tracking-widest hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all"
              disabled={loading}
            >
              {loading ? 'Authenticating...' : 'Secure Login'}
            </button>
          </form>
          
          <div className="mt-8 text-center text-sm font-bold">
            <a href="/" className="hover:text-[#ff00ff] hover:underline decoration-2 underline-offset-4 uppercase transition-colors">← Abort / Return to Front</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
