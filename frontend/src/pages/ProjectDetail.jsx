import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMissionById, postuler, choisirFreelance, noterFreelance } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProjectDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ message: '', prix: '' });
  const [note, setNote] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { fetchProject(); }, [id]);

  const fetchProject = async () => {
    try {
      const res = await getMissionById(id);
      setProject(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handlePostuler = async (e) => {
    e.preventDefault();
    setSubmitting(true); setError('');
    try {
      await postuler(id, { message: form.message, prix: Number(form.prix) });
      setSuccess('Candidature envoyée avec succès.');
      setForm({ message: '', prix: '' });
      fetchProject();
    } catch (err) { setError(err.response?.data?.message || 'Une erreur est survenue'); }
    finally { setSubmitting(false); }
  };

  const handleChoisir = async (freelanceId) => {
    try {
      await choisirFreelance(id, { freelanceId });
      setSuccess('Freelance sélectionné avec succès.');
      fetchProject();
    } catch (err) { setError(err.response?.data?.message || 'Erreur'); }
  };

  const handleNoter = async () => {
    try {
      await noterFreelance(id, { note });
      setSuccess('Évaluation enregistrée.');
      fetchProject();
    } catch (err) { setError(err.response?.data?.message || 'Erreur'); }
  };

  const isClient = user?.id === project?.client?._id || user?.id === project?.client;
  const hasApplied = project?.candidatures?.some(c => c.freelance?._id === user?.id || c.freelance === user?.id);

  if (loading) return (
    <div style={{ background: 'transparent', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#5E6D55' }}>Chargement des détails...</p>
    </div>
  );

  const statusConfig = {
    ouvert: { color: '#14A800', bg: '#E8F5E9', label: 'Ouvert' },
    en_cours: { color: '#F59E0B', bg: '#FFF8E1', label: 'En cours' },
    terminé: { color: '#9E9E9E', bg: '#F5F5F5', label: 'Terminé' },
  };
  const status = statusConfig[project?.statut];

  return (
    <div style={{ background: '#F7F7F5', minHeight: '100vh', fontFamily: "'Inter', sans-serif", padding: '2rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        <button onClick={() => navigate('/projects')} style={{
          background: 'transparent', border: '1px solid #E0E0E0',
          color: '#5E6D55', padding: '8px 16px', borderRadius: '8px',
          cursor: 'pointer', fontSize: '0.875rem', marginBottom: '1.5rem',
          fontWeight: '600',
        }}>← Retour aux missions</button>

        {success && (
          <div style={{ background: '#E8F5E9', border: '1px solid #14A800', borderRadius: '8px', padding: '14px', marginBottom: '1.5rem', color: '#14A800', fontSize: '0.9rem', fontWeight: '600', textAlign: 'center' }}>
            {success}
          </div>
        )}
        {error && (
          <div style={{ background: '#FFF3F3', border: '1px solid #C62828', borderRadius: '8px', padding: '14px', marginBottom: '1.5rem', color: '#C62828', fontSize: '0.9rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem' }}>

          {/* Main Content */}
          <div>
            <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: '16px', padding: '2.5rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <span style={{ background: status?.bg, color: status?.color, padding: '4px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>
                  {status?.label}
                </span>
                <span style={{ color: '#9E9E9E', fontSize: '0.85rem' }}>
                  Publié le {new Date(project?.createdAt).toLocaleDateString('fr-FR')}
                </span>
              </div>

              <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.75rem', fontWeight: '800', color: '#1A1A1A', marginBottom: '1.5rem' }}>
                {project?.titre}
              </h1>

              <p style={{ color: '#5E6D55', lineHeight: '1.8', fontSize: '1rem', marginBottom: '2rem' }}>
                {project?.description}
              </p>

              <div style={{ display: 'flex', gap: '3rem', paddingTop: '1.5rem', borderTop: '1px solid #F0F0F0' }}>
                <div>
                  <div style={{ color: '#9E9E9E', fontSize: '0.75rem', fontWeight: '600', marginBottom: '4px', textTransform: 'uppercase' }}>Budget</div>
                  <div style={{ color: '#14A800', fontWeight: '800', fontSize: '1.4rem' }}>{project?.budget} Dh</div>
                </div>
                <div>
                  <div style={{ color: '#9E9E9E', fontSize: '0.75rem', fontWeight: '600', marginBottom: '4px', textTransform: 'uppercase' }}>Propositions</div>
                  <div style={{ color: '#1A1A1A', fontWeight: '800', fontSize: '1.4rem' }}>{project?.candidatures?.length || 0}</div>
                </div>
              </div>
            </div>

            {/* Candidatures reçues (Interface Client) */}
            {isClient && project?.candidatures?.length > 0 && (
              <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: '16px', padding: '2rem' }}>
                <h2 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#1A1A1A', marginBottom: '1.5rem' }}>Propositions reçues</h2>
                {project.candidatures.map((c, i) => (
                  <div key={i} style={{ border: '1px solid #F0F0F0', borderRadius: '12px', padding: '1.5rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <div style={{ fontWeight: '700', color: '#1A1A1A' }}>{c.freelance?.nom}</div>
                      <div style={{ color: '#14A800', fontWeight: '800' }}>{c.prix} Dh</div>
                    </div>
                    <p style={{ color: '#5E6D55', fontSize: '0.9rem', marginBottom: '1rem' }}>{c.message}</p>
                    {project.statut === 'ouvert' && (
                      <button onClick={() => handleChoisir(c.freelance?._id)} style={{ background: '#14A800', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem' }}>Accepter la proposition</button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            {user && user.role === 'freelance' && project?.statut === 'ouvert' && !hasApplied && (
              <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: '16px', padding: '2rem', position: 'sticky', top: '20px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#1A1A1A', marginBottom: '1.5rem' }}>Envoyer une proposition</h3>
                <form onSubmit={handlePostuler}>
                  <div style={{ marginBottom: '1.25rem' }}>
                    <label style={{ display: 'block', color: '#1A1A1A', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Votre tarif (Dh)</label>
                    <input type="number" placeholder=""
                      value={form.prix} onChange={e => setForm({ ...form, prix: e.target.value })} required
                      style={{ width: '100%', background: '#F7F7F5', border: '1px solid #E0E0E0', borderRadius: '8px', padding: '12px', outline: 'none', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', color: '#1A1A1A', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Message de motivation</label>
                    <textarea placeholder=""
                      value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required rows={5}
                      style={{ width: '100%', background: '#F7F7F5', border: '1px solid #E0E0E0', borderRadius: '8px', padding: '12px', outline: 'none', resize: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }}
                    />
                  </div>
                  <button type="submit" disabled={submitting} style={{
                    width: '100%', background: submitting ? '#9E9E9E' : '#14A800',
                    color: 'white', border: 'none', padding: '14px',
                    borderRadius: '8px', cursor: submitting ? 'not-allowed' : 'pointer',
                    fontWeight: '700', fontSize: '0.95rem'
                  }}>
                    {submitting ? 'Envoi...' : 'Soumettre ma candidature'}
                  </button>
                </form>
              </div>
            )}

            {hasApplied && (
              <div style={{ background: '#fff', border: '1px solid #14A800', borderRadius: '16px', padding: '2rem', textAlign: 'center' }}>
                <div style={{ color: '#14A800', fontWeight: '700', fontSize: '1rem', marginBottom: '0.5rem' }}>Candidature transmise</div>
                <p style={{ color: '#5E6D55', fontSize: '0.85rem' }}>Le client examine actuellement votre profil.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}