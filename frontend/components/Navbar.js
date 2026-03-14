import React from 'react';

export default function Navbar({ navigate, currentPage }) {
  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', zIndex: 200,
      background: 'rgba(13,17,23,0.9)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      padding: '0 2rem', height: '60px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      {/* LOGO */}
      <div onClick={() => navigate('home')} style={{
        fontFamily: "'Syne', sans-serif", fontSize: '20px', fontWeight: 800,
        color: '#1D9E75', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: '8px',
      }}>
        <div style={{
          width: '28px', height: '28px', background: '#1D9E75',
          borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        FreeLance3
      </div>

      {/* LIENS */}
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {[
          ['home', 'Accueil'],
          ['missions', 'Missions'],
          ['dashboard', 'Dashboard'],
        ].map(([page, label]) => (
          <button key={page} onClick={() => navigate(page)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '13px', fontFamily: "'DM Sans', sans-serif",
            color: currentPage === page ? '#1D9E75' : '#8b949e',
          }}>
            {label}
          </button>
        ))}
      </div>

      {/* BOUTONS */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={() => navigate('login')} style={{
          padding: '7px 16px', border: '1px solid #1D9E75',
          color: '#1D9E75', background: 'none', borderRadius: '8px',
          fontSize: '13px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
        }}>
          Connexion
        </button>
        <button onClick={() => navigate('register')} style={{
          padding: '7px 16px', background: '#1D9E75',
          color: 'white', border: 'none', borderRadius: '8px',
          fontSize: '13px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
        }}>
          S'inscrire
        </button>
      </div>
    </nav>
  );
}