import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Web3Provider } from './context/Web3Context';  // ← AJOUTER cette ligne
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Dashboard from './pages/Dashboard';
import CreateProject from './pages/CreateProject';

function AppContent() {
  return (
    <Router>
      {/* BACKGROUND VIDEO FIXE */}
      <div style={{
        position: 'fixed', top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: -1, overflow: 'hidden',
      }}>
        <video autoPlay muted loop playsInline style={{
          width: '100%', height: '100%',
          objectFit: 'cover',
          filter: 'blur(3px) brightness(0.5)',
          transform: 'scale(1.05)',
        }}>
          <source src="/video.mp4" type="video/mp4" />
        </video>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(245, 247, 243, 0.78)',
        }} />
      </div>

      <Navbar />

      <div style={{ position: 'relative', zIndex: 1, paddingTop: '72px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-project" element={<CreateProject />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Web3Provider>       {/* ← AJOUTER */}
        <AppContent />
      </Web3Provider>      {/* ← AJOUTER */}
    </AuthProvider>
  );
}