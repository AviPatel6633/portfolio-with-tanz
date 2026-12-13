import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, Navigate } from 'react-router-dom';
import PortfolioPage from './pages/portfolio/PortfolioPage';
import { THEMES } from './pages/portfolio/themes';
import ThankYou from './pages/portfolio/ThankYou';
import ProtectedRoute from './components/admin/ProtectedRoute';
import { ToastProvider } from './components/admin/Toast';

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminProjects = lazy(() => import('./pages/admin/AdminProjects'));
const AdminSkills = lazy(() => import('./pages/admin/AdminSkills'));
const AdminExperiences = lazy(() => import('./pages/admin/AdminExperiences'));
const AdminAbout = lazy(() => import('./pages/admin/AdminAbout'));
const AdminMessages = lazy(() => import('./pages/admin/AdminMessages'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center bg-neutral-950" role="status">
    <div className="h-12 w-12 rounded-full border-4 border-neutral-700 border-t-white animate-spin" />
  </div>
);

const ThemePreview = () => {
  const { name } = useParams();
  if (!THEMES[name]) return <Navigate to="/theme" replace />;
  return <PortfolioPage theme={name} />;
};

// Gallery of available themes (can be disabled in Settings > "Allow theme preview").
const ThemeSelector = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-950 text-white p-6">
    <h1 className="text-4xl font-bold mb-8">Preview a theme</h1>
    <div className="flex flex-wrap gap-6 justify-center max-w-4xl">
      <Link to="/theme/glass" className="border border-blue-500/40 bg-slate-900 p-8 rounded-2xl text-center hover:-translate-y-2 transition-all w-64">
        <h2 className="text-2xl font-bold mb-2">Glass</h2>
        <p className="text-slate-400 text-sm">Glassmorphism, light and dark</p>
      </Link>
      <Link to="/theme/brutalist" className="border-2 border-white bg-black p-8 text-center hover:bg-white hover:text-black transition-all hover:-translate-y-2 w-64">
        <h2 className="text-2xl font-black uppercase mb-2">Brutalist</h2>
        <p className="text-gray-500 text-sm font-mono">Raw engineer aesthetic</p>
      </Link>
      <Link to="/theme/cyberpunk" className="border border-cyan-500 bg-[#050510] p-8 rounded text-center hover:shadow-[0_0_15px_#06b6d4] transition-all hover:-translate-y-2 w-64">
        <h2 className="text-2xl font-black text-cyan-400 mb-2 font-mono">Cyberpunk</h2>
        <p className="text-fuchsia-400 text-sm font-mono">Neon tech futuristic</p>
      </Link>
      <Link to="/theme/bento" className="bg-[#f5f5f7] border border-gray-200 p-8 rounded-3xl text-center hover:-translate-y-2 transition-all w-64 text-black">
        <h2 className="text-2xl font-semibold mb-2 tracking-tight">Bento</h2>
        <p className="text-gray-500 text-sm">Clean grid layout</p>
      </Link>
    </div>
  </div>
);

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-950 text-white p-6 text-center">
    <h1 className="text-6xl font-black mb-4">404</h1>
    <p className="text-neutral-400 mb-8">This page does not exist.</p>
    <Link to="/" className="rounded-lg bg-white text-black px-6 py-3 font-semibold">Back home</Link>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<PortfolioPage />} />
            <Route path="/theme" element={<ThemeSelector />} />
            <Route path="/theme/:name" element={<ThemePreview />} />
            <Route path="/thank-you" element={<ThankYou />} />

            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="skills" element={<AdminSkills />} />
              <Route path="experiences" element={<AdminExperiences />} />
              <Route path="about" element={<AdminAbout />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
