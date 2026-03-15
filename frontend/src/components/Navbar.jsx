import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWeb3 } from '../context/Web3Context';  // ← AJOUTER

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const { compte, connecter, chargement } = useWeb3();  // ← AJOUTER
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logoutUser(); navigate('/'); };
  const isActive = (path) => location.pathname === path;

  // Raccourcit l'adresse MetaMask : 0xf39F...2266
  const adresseCourte = compte
    ? `${compte.slice(0, 6)}...${compte.slice(-4)}`
    : null;

  return (
    <nav style={{
      background: "rgba(255,255,255,0.18)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.25)",
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 1000,
      padding: '0 2rem',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: '72px',
      }}>
        {/* Logo — inchangé */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div style={{
            background: '#14A800', color: 'white',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: '800', fontSize: '1.4rem',
            padding: '4px 12px', borderRadius: '8px',
            letterSpacing: '-0.5px',
          }}>
            Free<span style={{ color: '#B2F0E8' }}>Lance</span>
          </div>
        </Link>

        {/* Center Links — inchangé */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {user && (
            <Link to="/dashboard" style={{
              color: isActive('/dashboard') ? '#14A800' : '#1A1A1A',
              textDecoration: 'none', fontSize: '0.95rem', fontWeight: '600',
              borderBottom: isActive('/dashboard') ? '2px solid #14A800' : '2px solid transparent',
              paddingBottom: '4px',
            }}>Mon espace</Link>
          )}
          {user?.role === 'client' && (
            <Link to="/create-project" style={{
              color: isActive('/create-project') ? '#14A800' : '#1A1A1A',
              textDecoration: 'none', fontSize: '0.95rem', fontWeight: '600',
              borderBottom: isActive('/create-project') ? '2px solid #14A800' : '2px solid transparent',
              paddingBottom: '4px',
            }}>Poster une mission</Link>
          )}
        </div>

        {/* Auth + MetaMask */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>

          {/* ── BOUTON METAMASK (nouveau) ── */}
          {compte ? (
            // Wallet connecté → affiche l'adresse en vert
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'rgba(20,168,0,0.12)',
              border: '1px solid rgba(20,168,0,0.3)',
              borderRadius: '50px', padding: '6px 14px',
              fontSize: '0.82rem', fontWeight: '600', color: '#14A800',
            }}>
              <span style={{ fontSize: '10px' }}>●</span>
              {adresseCourte}
            </div>
          ) : (
            // Pas connecté → bouton MetaMask
            <button
              onClick={connecter}
              disabled={chargement}
              style={{
                background: 'rgba(255,255,255,0.25)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,150,0,0.4)',
                color: '#b36000', padding: '8px 16px',
                borderRadius: '30px', cursor: 'pointer',
                fontSize: '0.85rem', fontWeight: '700',
                display: 'flex', alignItems: 'center', gap: '6px',
              }}
            >
              🦊 {chargement ? "Connexion..." : "Connecter Wallet"}
            </button>
          )}

          {/* ── AUTH (inchangé) ── */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: 'rgba(255,255,255,0.25)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.4)',
                borderRadius: '50px', padding: '6px 14px',
              }}>
                <div style={{
                  width: '32px', height: '32px',
                  background: '#14A800', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: '700', fontSize: '14px',
                }}>
                  {user.nom?.charAt(0).toUpperCase()}
                </div>
                <span style={{ color: '#1A1A1A', fontSize: '0.9rem', fontWeight: '600' }}>
                  {user.nom}
                </span>
                <span style={{
                  background: user.role === 'client' ? 'rgba(20,168,0,0.15)' : 'rgba(21,101,192,0.12)',
                  color: user.role === 'client' ? '#14A800' : '#1565C0',
                  fontSize: '0.72rem', padding: '2px 8px',
                  borderRadius: '20px', fontWeight: '600',
                }}>{user.role}</span>
              </div>
              <button onClick={handleLogout} style={{
                background: 'rgba(255,255,255,0.25)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.4)',
                color: '#1A1A1A', padding: '8px 16px', borderRadius: '8px',
                cursor: 'pointer', fontSize: '0.875rem', fontWeight: '600',
              }}>Déconnexion</button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <Link to="/login" style={{
                color: '#14A800', textDecoration: 'none',
                padding: '8px 20px', borderRadius: '30px',
                fontSize: '0.9rem', fontWeight: '700',
                border: '2px solid #14A800',
                background: 'rgba(255,255,255,0.25)',
                backdropFilter: 'blur(8px)',
              }}>Connexion</Link>
              <Link to="/register" style={{
                background: '#14A800', color: 'white',
                textDecoration: 'none', padding: '8px 20px',
                borderRadius: '30px', fontSize: '0.9rem', fontWeight: '700',
                boxShadow: '0 2px 8px rgba(20,168,0,0.3)',
              }}>Inscription</Link>
            </div>
          )}

        </div>
      </div>
    </nav>
  );
}