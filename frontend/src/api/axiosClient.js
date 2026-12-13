import axios from 'axios';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Origin of the API server, used to resolve uploaded files such as "/uploads/abc.png".
const API_ORIGIN = (() => {
  try {
    return new URL(API_URL, window.location.origin).origin;
  } catch {
    return '';
  }
})();

const axiosClient = axios.create({
  baseURL: API_URL,
  // Auth is an httpOnly cookie set by the API; it is never stored in JavaScript.
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const path = window.location.pathname;
    // Session expired while using the admin panel: send the user back to login.
    if (error.response?.status === 401 && path.startsWith('/admin') && path !== '/admin/login') {
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  },
);

/** Turns an API path like "/uploads/x.png" into a full URL; leaves other URLs untouched. */
export const assetUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('/uploads/')) return `${API_ORIGIN}${url}`;
  return url;
};

/** Best human-readable message from an axios error. */
export const getErrorMessage = (err, fallback = 'Something went wrong') => {
  if (!err?.response) return 'Cannot reach the server. Check your connection.';
  return err.response.data?.message || fallback;
};

/** Field-level validation errors from the API, as { field: message }. */
export const getFieldErrors = (err) =>
  Object.fromEntries((err?.response?.data?.errors || []).map((e) => [e.field, e.message]));

export default axiosClient;
