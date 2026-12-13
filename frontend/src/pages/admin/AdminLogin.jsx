import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient, { getErrorMessage } from '../../api/axiosClient';

const inputClass =
  'w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#00ff00] transition-all';

/**
 * Login page. On a fresh install (no accounts yet) it becomes a one-time
 * "create your admin account" form instead.
 */
const AdminLogin = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState('checking'); // checking | login | setup
  const [form, setForm] = useState({ name: '', userName: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Admin login';
    let alive = true;
    // Already logged in? Go straight to the dashboard.
    axiosClient
      .get('/auth/me')
      .then(() => alive && navigate('/admin', { replace: true }))
      .catch(() =>
        axiosClient
          .get('/auth/setup')
          .then((res) => alive && setMode(res.data.data.needsSetup ? 'setup' : 'login'))
          .catch(() => alive && setMode('login')),
      );
    return () => {
      alive = false;
    };
  }, [navigate]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const login = (email, password) => axiosClient.post('/auth/login', { email, password });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'setup' && form.password !== form.confirm) return setError('Passwords do not match');
    setLoading(true);
    try {
      if (mode === 'setup') {
        await axiosClient.post('/auth/register', {
          name: form.name,
          userName: form.userName || form.email.split('@')[0],
          email: form.email,
          password: form.password,
        });
      }
      await login(form.email, form.password);
      navigate(mode === 'setup' ? '/admin/about' : '/admin', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Invalid credentials'));
    } finally {
      setLoading(false);
    }
  };

  if (mode === 'checking') {
    return <div className="min-h-screen flex items-center justify-center bg-[#e5e5e5] font-mono font-black uppercase text-2xl animate-pulse">Loading...</div>;
  }

  const setup = mode === 'setup';

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#e5e5e5] text-black font-mono overflow-hidden p-4">
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20z' fill='%23000000' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E")` }}></div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-white border-4 border-black p-8 sm:p-10 shadow-[8px_8px_0px_0px_#ff00ff]">
          <div className="text-center mb-8 border-b-4 border-black pb-6">
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">{setup ? 'Welcome' : 'SYS_ADMIN'}</h1>
            <p className="font-bold text-gray-500 uppercase">{setup ? 'Create your admin account' : 'Authorize Access'}</p>
          </div>

          {setup && (
            <p className="mb-6 p-3 border-4 border-black bg-[#00ff00] font-bold text-sm">
              This is a new installation. The account you create now will own this site. Registration closes after this.
            </p>
          )}

          {error && (
            <div role="alert" className="mb-6 p-4 bg-red-500 text-white font-bold border-4 border-black uppercase text-center">
              [!] {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {setup && (
              <div>
                <label htmlFor="name" className="block font-bold uppercase mb-2">Your name</label>
                <input id="name" className={inputClass} value={form.name} onChange={set('name')} required autoComplete="name" />
              </div>
            )}
            <div>
              <label htmlFor="email" className="block font-bold uppercase mb-2">Email</label>
              <input id="email" type="email" className={inputClass} placeholder="you@example.com" value={form.email} onChange={set('email')} required autoComplete="email" />
            </div>
            <div>
              <label htmlFor="password" className="block font-bold uppercase mb-2">Password</label>
              <input id="password" type="password" className={inputClass} placeholder="********" value={form.password} onChange={set('password')} required minLength={setup ? 8 : undefined} autoComplete={setup ? 'new-password' : 'current-password'} />
            </div>
            {setup && (
              <div>
                <label htmlFor="confirm" className="block font-bold uppercase mb-2">Confirm password</label>
                <input id="confirm" type="password" className={inputClass} value={form.confirm} onChange={set('confirm')} required minLength={8} autoComplete="new-password" />
              </div>
            )}
            <button
              type="submit"
              className="w-full mt-6 border-4 border-black bg-[#00ff00] hover:bg-[#ff00ff] hover:text-white p-4 font-black uppercase tracking-widest hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all disabled:opacity-60"
              disabled={loading}
            >
              {loading ? 'Please wait...' : setup ? 'Create Account' : 'Secure Login'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm font-bold">
            <Link to="/" className="hover:text-[#ff00ff] hover:underline decoration-2 underline-offset-4 uppercase transition-colors">← Back to site</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
