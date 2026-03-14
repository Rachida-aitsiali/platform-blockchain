import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMissions } from '../services/api';
import { useAuth } from '../context/AuthContext';

// Icônes SVG professionnelles (Lucide-style)
const Icons = {
  Briefcase: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>,
  Clock: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>,
  Check: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>,
  Users: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
  Empty: () => <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#E0E0E0" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>
};

export default function Dashboard() {
  const { user } = useAuth();
  const [myProjects, setMyProjects] = useState([]);
  const [allProjects, setAllProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const res = await getMissions();
      const all = res.data;
      setAllProjects(all);
      if (user?.role === 'client') {
        setMyProjects(all.filter(p => p.client?._id === user.id || p.client === user.id));
      } else {
        setMyProjects(all.filter(p =>
          p.candidatures?.some(c => c.freelance?._id === user.id || c.freelance === user.id) ||
          p.freelanceChoisi === user.id ||
          p.freelanceChoisi?._id === user.id
        ));
      }
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const stats = user?.role === 'client' ? [
    { label: 'Mes missions', value: myProjects.length, icon: <Icons.Briefcase />, color: '#14A800' },
    { label: 'En cours', value: myProjects.filter(p => p.statut === 'en_cours').length, icon: <Icons.Clock />, color: '#F59E0B' },
    { label: 'Terminées', value: myProjects.filter(p => p.statut === 'terminé').length, icon: <Icons.Check />, color: '#1565C0' },
    { label: 'Candidatures reçues', value: myProjects.reduce((acc, p) => acc + (p.candidatures?.length || 0), 0), icon: <Icons.Users />, color: '#7B1FA2' },
  ] : [
    { label: 'Mes candidatures', value: myProjects.length, icon: <Icons.Briefcase />, color: '#14A800' },
    { label: 'En cours', value: myProjects.filter(p => p.statut === 'en_cours').length, icon: <Icons.Clock />, color: '#F59E0B' },
    { label: 'Missions ouvertes', value: allProjects.length, icon: <Icons.Check />, color: '#1565C0' },
    { label: 'Ma note', value: user?.note > 0 ? `${user.note}/5` : 'N/A', icon: <Icons.Users />, color: '#F59E0B' },
  ];

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>

      {/* Header épuré */}
      <div style={{ background: '#fff', borderBottom: '1px solid #E0E0E0', padding: '2.5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem' }}>
          <div>
            <span style={{ color: '#14A800', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {user?.role === 'client' ? 'Espace Client' : 'Espace Freelance'}
            </span>
            <h1 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '2rem', fontWeight: '800', color: '#1A1A1A', marginTop: '0.5rem'
            }}>Bonjour, {user?.nom}</h1>
          </div>
          <Link to={user?.role === 'client' ? '/create-project' : '/projects'} style={{
            background: '#14A800', color: 'white', textDecoration: 'none',
            padding: '12px 28px', borderRadius: '8px', fontWeight: '600',
            fontSize: '0.95rem', transition: 'all 0.2s'
          }}>
            {user?.role === 'client' ? 'Nouvelle mission' : 'Trouver des missions'}
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem' }}>

        {/* Stats avec icônes SVG */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {stats.map((stat, i) => (
            <div key={i} style={{
              background: '#fff', border: '1px solid #E0E0E0',
              borderRadius: '16px', padding: '1.5rem',
              boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
            }}>
              <div style={{ color: stat.color, marginBottom: '1rem', background: `${stat.color}10`, width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {stat.icon}
              </div>
              <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#1A1A1A', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {stat.value}
              </div>
              <div style={{ color: '#5E6D55', fontSize: '0.85rem', fontWeight: '500', marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Liste des projets */}
        <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #F0F0F0' }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '700', color: '#1A1A1A', fontSize: '1.1rem' }}>
              {user?.role === 'client' ? 'Mes missions' : 'Mes candidatures'}
            </h2>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#9E9E9E' }}>Chargement...</div>
          ) : myProjects.length === 0 ? (
            /* État vide professionnel avec illustration SVG */
            <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
              <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                <Icons.Empty />
              </div>
              <h3 style={{ color: '#1A1A1A', marginBottom: '0.5rem', fontSize: '1.2rem', fontWeight: '700' }}>
                Aucune activité pour le moment
              </h3>
              <p style={{ color: '#5E6D55', marginBottom: '2rem', fontSize: '0.95rem', maxWidth: '300px', margin: '0 auto 2rem' }}>
                {user?.role === 'client' ? 'Commencez par publier votre premier projet pour attirer des talents.' : 'Explorez les projets disponibles et envoyez vos propositions.'}
              </p>
              {user?.role === 'client' && (
                <Link to="/create-project" style={{
                  background: '#14A800', color: 'white', textDecoration: 'none',
                  padding: '12px 32px', borderRadius: '8px', fontWeight: '600',
                }}>
                  Créer une mission
                </Link>
              )}
            </div>
          ) : (
            myProjects.map((project, i) => (
              <Link key={project._id} to={`/projects/${project._id}`} style={{
                textDecoration: 'none', display: 'flex',
                justifyContent: 'space-between', alignItems: 'center',
                padding: '1.5rem', gap: '1rem', flexWrap: 'wrap',
                borderBottom: i < myProjects.length - 1 ? '1px solid #F0F0F0' : 'none',
                transition: 'background 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = '#F9F9F8'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div>
                  <h3 style={{ color: '#1A1A1A', fontWeight: '700', marginBottom: '6px', fontSize: '1rem' }}>
                    {project.titre}
                  </h3>
                  <div style={{ display: 'flex', gap: '1.5rem', color: '#5E6D55', fontSize: '0.85rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                       <span style={{fontWeight: '700', color: '#14A800'}}>{project.budget} Dh</span>
                    </span>
                    <span>{project.candidatures?.length || 0} propositions</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{
                    background: project.statut === 'ouvert' ? '#E8F5E9' : project.statut === 'en_cours' ? '#FFF8E1' : '#F5F5F5',
                    color: project.statut === 'ouvert' ? '#14A800' : project.statut === 'en_cours' ? '#F59E0B' : '#757575',
                    padding: '6px 14px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px'
                  }}>
                    {project.statut}
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}