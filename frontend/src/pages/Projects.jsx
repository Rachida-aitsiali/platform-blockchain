import { useState, useEffect } from 'react';
import { getMissions } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { user } = useAuth();

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    try {
      const res = await getMissions();
      setProjects(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const filtered = projects.filter(p =>
    p.titre.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>

      {/* Header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #E0E0E0', padding: '3rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
              <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '2rem', fontWeight: '800', color: '#1A1A1A', marginBottom: '0.5rem' }}>Missions disponibles</h1>
              <p style={{ color: '#5E6D55', fontSize: '0.95rem' }}>{projects.length} opportunités correspondent à votre recherche</p>
            </div>
            {user?.role === 'client' && (
              <Link to="/create-project" style={{ background: '#14A800', color: 'white', textDecoration: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: '600', fontSize: '0.9rem' }}>Publier une mission</Link>
            )}
          </div>

          {/* Search Bar avec icône SVG */}
          <div style={{ position: 'relative', maxWidth: '600px' }}>
            <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9E9E9E' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
            <input
              type="text" placeholder="Métier, compétence ou mot-clé..."
              value={search} onChange={e => setSearch(e.target.value)}
              style={{ width: '100%', background: '#F7F7F5', border: '1px solid #E0E0E0', borderRadius: '12px', padding: '14px 16px 14px 48px', color: '#1A1A1A', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 2rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '5rem', color: '#5E6D55' }}>
            <p>Chargement des opportunités...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem', background: '#fff', border: '1px solid #E0E0E0', borderRadius: '16px' }}>
            <h3 style={{ color: '#1A1A1A', fontWeight: '700', marginBottom: '0.5rem' }}>Aucun résultat trouvé</h3>
            <p style={{ color: '#5E6D55' }}>Ajustez vos filtres ou effectuez une nouvelle recherche.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
            {filtered.map(project => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}