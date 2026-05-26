import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Home from './pages/portfolio/Home';
import HomeBrutalist from './pages/portfolio/HomeBrutalist';
import HomeCyberpunk from './pages/portfolio/HomeCyberpunk';
import HomeBento from './pages/portfolio/HomeBento';
import ThankYou from './pages/portfolio/ThankYou';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProjects from './pages/admin/AdminProjects';
import AdminSkills from './pages/admin/AdminSkills';
import AdminExperiences from './pages/admin/AdminExperiences';
import AdminAbout from './pages/admin/AdminAbout';
import AdminMessages from './pages/admin/AdminMessages';

// Simple Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

// Landing page to choose theme
const ThemeSelector = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6">
    <h1 className="text-4xl font-bold mb-8">Select Your Portfolio Theme</h1>
    <div className="flex flex-wrap gap-6 justify-center max-w-4xl">
      <Link to="/theme/glass" className="glass-card p-8 rounded-2xl text-center hover:border-primary transition-all hover:-translate-y-2 w-64">
        <h2 className="text-2xl font-bold mb-2">Original</h2>
        <p className="text-text-muted text-sm">Dark mode glassmorphism</p>
      </Link>
      <Link to="/theme/brutalist" className="border-2 border-white bg-black p-8 rounded-none text-center hover:bg-white hover:text-black transition-all hover:-translate-y-2 w-64">
        <h2 className="text-2xl font-black uppercase mb-2">Brutalist</h2>
        <p className="text-gray-500 text-sm font-mono">Raw engineer aesthetic</p>
      </Link>
      <Link to="/theme/cyberpunk" className="border border-cyan-500 bg-[#050510] p-8 rounded text-center hover:shadow-[0_0_15px_#06b6d4] transition-all hover:-translate-y-2 w-64">
        <h2 className="text-2xl font-black text-cyan-400 mb-2 font-mono">Cyberpunk</h2>
        <p className="text-fuchsia-400 text-sm font-mono">Neon tech futuristic</p>
      </Link>
      <Link to="/theme/bento" className="bg-[#f5f5f7] border border-gray-200 shadow-sm p-8 rounded-3xl text-center hover:shadow-md transition-all hover:-translate-y-2 w-64 text-black">
        <h2 className="text-2xl font-semibold mb-2 tracking-tight">Bento Box</h2>
        <p className="text-gray-500 text-sm">Clean Apple-esque UI</p>
      </Link>
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Theme Selector Landing */}
        <Route path="/" element={<HomeBrutalist />} />

        {/* The 4 Themes */}
        <Route path="/theme/" element={<ThemeSelector />} />
        <Route path="/theme/glass" element={<Home />} />
        <Route path="/theme/brutalist" element={<HomeBrutalist />} />
        <Route path="/theme/cyberpunk" element={<HomeCyberpunk />} />
        <Route path="/theme/bento" element={<HomeBento />} />
        
        <Route path="/thank-you" element={<ThankYou />} />

        {/* Admin Authentication */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Routes */}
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
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
