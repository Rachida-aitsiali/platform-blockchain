import { Link } from 'react-router-dom';

export default function ProjectCard({ project }) {
  const statusConfig = {
    ouvert: { bg: '#E8F5E9', color: '#14A800', label: 'Ouvert' },
    en_cours: { bg: '#FFF8E1', color: '#F59E0B', label: 'En cours' },
    terminé: { bg: '#F5F5F5', color: '#9E9E9E', label: 'Terminé' },
  };
  const status = statusConfig[project.statut] || statusConfig.ouvert;

  return (
    <div style={{
      background: '#fff', border: '1px solid #E0E0E0',
      borderRadius: '12px', padding: '1.5rem', transition: 'all 0.2s',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <span style={{
          background: status.bg, color: status.color,
          fontSize: '0.75rem', padding: '3px 10px',
          borderRadius: '20px', fontWeight: '600',
        }}>{status.label}</span>
      </div>

      <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#1A1A1A', marginBottom: '0.5rem' }}>{project.titre}</h3>
      <p style={{ color: '#5E6D55', fontSize: '0.875rem', marginBottom: '1.25rem' }}>{project.description}</p>

      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        paddingTop: '1rem', borderTop: '1px solid #F0F0F0',
      }}>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <div>
            <div style={{ color: '#9E9E9E', fontSize: '0.75rem' }}>Budget</div>
            <div style={{ color: '#14A800', fontWeight: '700' }}>{project.budget} Dh</div>
          </div>
          <div>
            <div style={{ color: '#9E9E9E', fontSize: '0.75rem' }}>Candidats</div>
            <div style={{ color: '#1A1A1A', fontWeight: '700' }}>{project.candidatures?.length || 0}</div>
          </div>
        </div>
        <Link to={`/projects/${project._id}`} style={{
          background: '#14A800', color: 'white', textDecoration: 'none',
          padding: '8px 20px', borderRadius: '30px', fontSize: '0.85rem', fontWeight: '600',
        }}>Voir détails</Link>
      </div>
    </div>
  );
}