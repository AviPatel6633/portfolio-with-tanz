import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

/** Verifies the session cookie with the API before showing admin pages. */
const ProtectedRoute = ({ children }) => {
  const [state, setState] = useState({ status: 'checking', user: null });

  useEffect(() => {
    let alive = true;
    axiosClient
      .get('/auth/me')
      .then((res) => alive && setState({ status: 'ok', user: res.data.data }))
      .catch(() => alive && setState({ status: 'denied', user: null }));
    return () => {
      alive = false;
    };
  }, []);

  if (state.status === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#e5e5e5] font-mono font-black uppercase text-2xl animate-pulse">
        Verifying_Session...
      </div>
    );
  }
  if (state.status === 'denied') return <Navigate to="/admin/login" replace />;
  return children;
};

export default ProtectedRoute;
