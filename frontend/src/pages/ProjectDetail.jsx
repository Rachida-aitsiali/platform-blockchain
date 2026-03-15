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
    ouvert: { color: '#14A800', bg: 'rgba(20,168,0,0.12)', label: 'Ouvert' },
    en_cours: { color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', label: 'En cours' },
    terminé: { color: '#9E9E9E', bg: 'rgba(158,158,158,0.12)', label: 'Terminé' },
  };
  const status = statusConfig[project?.statut];

  return (
    <div style={{
      background: 'transparent',
      minHeight: '100vh',
      fontFamily: "'Inter', sans-serif",
      padding: '2rem',
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        {/* Retour */}
        <button onClick={() => navigate('/projects')} style={{
          background: 'rgba(255,255,255,0.5)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.6)',
          color: '#1A1A1A', padding: '8px 16px', borderRadius: '8px',
          cursor: 'pointer', fontSize: '0.875rem', marginBottom: '1.5rem',
          fontWeight: '600',
        }}>← Retour aux missions</button>

        {/* Alerts */}
        {success && (
          <div style={{ background: 'rgba(20,168,0,0.12)', border: '1px solid rgba(20,168,0,0.3)', borderRadius: '8px', padding: '14px', marginBottom: '1.5rem', color: '#14A800', fontSize: '0.9rem', fontWeight: '600', textAlign: 'center' }}>
            {success}
          </div>
        )}
        {error && (
          <div style={{ background: 'rgba(198,40,40,0.08)', border: '1px solid rgba(198,40,40,0.3)', borderRadius: '8px', padding: '14px', marginBottom: '1.5rem', color: '#C62828', fontSize: '0.9rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem' }}>

          {/* ===== MAIN ===== */}
          <div>
            {/* Card principale */}
            <div style={{
              background: 'rgba(255,255,255,0.75)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.85)',
              borderRadius: '16px', padding: '2.5rem',
              marginBottom: '1.5rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span style={{
                  background: status?.bg, color: status?.color,
                  padding: '4px 12px', borderRadius: '6px',
                  fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}>
                  {status?.label}
                </span>
                <span style={{ color: '#9E9E9E', fontSize: '0.85rem' }}>
                  Publié le {new Date(project?.createdAt).toLocaleDateString('fr-FR')}
                </span>
              </div>

              <h1 style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '1.75rem', fontWeight: '800',
                color: '#1A1A1A', marginBottom: '1rem',
                textTransform: 'capitalize',
              }}>
                {project?.titre}
              </h1>

              <p style={{
                color: '#5E6D55', lineHeight: '1.8',
                fontSize: '1rem', marginBottom: '2rem',
              }}>
                {project?.description}
              </p>

              {/* Budget + Propositions */}
              <div style={{
                display: 'flex', gap: '3rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid rgba(0,0,0,0.06)',
              }}>
                <div>
                  <div style={{ color: '#9E9E9E', fontSize: '0.72rem', fontWeight: '700', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Budget</div>
                  <div style={{ color: '#14A800', fontWeight: '800', fontSize: '1.4rem' }}>{project?.budget} Dh</div>
                </div>
                <div>
                  <div style={{ color: '#9E9E9E', fontSize: '0.72rem', fontWeight: '700', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Propositions</div>
                  <div style={{ color: '#1A1A1A', fontWeight: '800', fontSize: '1.4rem' }}>{project?.candidatures?.length || 0}</div>
                </div>
                {project?.categorie && (
                  <div>
                    <div style={{ color: '#9E9E9E', fontSize: '0.72rem', fontWeight: '700', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Catégorie</div>
                    <div style={{ color: '#1A1A1A', fontWeight: '700', fontSize: '1rem' }}>{project.categorie}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Candidatures reçues (Client) */}
            {isClient && project?.candidatures?.length > 0 && (
              <div style={{
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.85)',
                borderRadius: '16px', padding: '2rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}>
                <div style={{
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', marginBottom: '1.5rem',
                }}>
                  <h2 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>
                    Propositions reçues
                  </h2>
                  <span style={{
                    background: '#E8F5E9', color: '#14A800',
                    fontSize: '0.75rem', fontWeight: '700',
                    padding: '3px 10px', borderRadius: '20px',
                  }}>
                    {project.candidatures.length} au total
                  </span>
                </div>

                {project.candidatures.map((c, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.6)',
                    border: '1px solid rgba(0,0,0,0.06)',
                    borderRadius: '12px', padding: '1.5rem',
                    marginBottom: i < project.candidatures.length - 1 ? '1rem' : 0,
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '36px', height: '36px',
                          background: '#14A800', borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: 'white', fontWeight: '700', fontSize: '14px', flexShrink: 0,
                        }}>
                          {c.freelance?.nom?.charAt(0).toUpperCase()}
                        </div>
                        <span style={{ fontWeight: '700', color: '#1A1A1A' }}>{c.freelance?.nom}</span>
                      </div>
                      <span style={{
                        color: '#14A800', fontWeight: '800', fontSize: '1.1rem',
                      }}>{c.prix} Dh</span>
                    </div>
                    <p style={{ color: '#5E6D55', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1rem' }}>
                      {c.message}
                    </p>
                    {project.statut === 'ouvert' && (
                      <button onClick={() => handleChoisir(c.freelance?._id)} style={{
                        background: '#14A800', color: 'white',
                        border: 'none', padding: '9px 22px',
                        borderRadius: '8px', cursor: 'pointer',
                        fontWeight: '600', fontSize: '0.85rem',
                        boxShadow: '0 3px 10px rgba(20,168,0,0.25)',
                      }}>
                        Accepter la proposition
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Notation (Client — mission terminée) */}
            {isClient && project?.statut === 'terminé' && !project?.notedonnee && (
              <div style={{
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.85)',
                borderRadius: '16px', padding: '2rem',
                marginTop: '1.5rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}>
                <h3 style={{ fontWeight: '700', color: '#1A1A1A', marginBottom: '1rem', fontSize: '1rem' }}>
                  Évaluer le freelance
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <label style={{ color: '#5E6D55', fontSize: '0.9rem', fontWeight: '600' }}>Note :</label>
                  <select value={note} onChange={e => setNote(Number(e.target.value))} style={{
                    background: 'rgba(255,255,255,0.8)', border: '1px solid rgba(0,0,0,0.1)',
                    borderRadius: '8px', padding: '8px 12px', fontWeight: '600', cursor: 'pointer',
                  }}>
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}/5</option>)}
                  </select>
                </div>
                <button onClick={handleNoter} style={{
                  background: '#14A800', color: 'white', border: 'none',
                  padding: '10px 24px', borderRadius: '8px',
                  cursor: 'pointer', fontWeight: '700', fontSize: '0.9rem',
                }}>
                  Soumettre l'évaluation
                </button>
              </div>
            )}
          </div>

          {/* ===== SIDEBAR ===== */}
          <div>
            {/* Formulaire candidature (Freelance) */}
            {user && user.role === 'freelance' && project?.statut === 'ouvert' && !hasApplied && (
              <div style={{
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.85)',
                borderRadius: '16px', padding: '2rem',
                position: 'sticky', top: '90px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}>
                <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#1A1A1A', marginBottom: '1.5rem' }}>
                  Envoyer une proposition
                </h3>
                <form onSubmit={handlePostuler}>
                  <div style={{ marginBottom: '1.25rem' }}>
                    <label style={{ display: 'block', color: '#1A1A1A', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>
                      Votre tarif (Dh)
                    </label>
                    <input type="number"
                      value={form.prix}
                      onChange={e => setForm({ ...form, prix: e.target.value })}
                      required
                      style={{
                        width: '100%', background: 'rgba(255,255,255,0.7)',
                        border: '1px solid rgba(0,0,0,0.1)', borderRadius: '8px',
                        padding: '12px', outline: 'none', boxSizing: 'border-box',
                        fontSize: '0.95rem',
                      }}
                      onFocus={e => e.target.style.borderColor = '#14A800'}
                      onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                    />
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', color: '#1A1A1A', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>
                      Message de motivation
                    </label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      required rows={5}
                      style={{
                        width: '100%', background: 'rgba(255,255,255,0.7)',
                        border: '1px solid rgba(0,0,0,0.1)', borderRadius: '8px',
                        padding: '12px', outline: 'none', resize: 'none',
                        boxSizing: 'border-box', fontFamily: 'inherit', fontSize: '0.95rem',
                      }}
                      onFocus={e => e.target.style.borderColor = '#14A800'}
                      onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                    />
                  </div>
                  <button type="submit" disabled={submitting} style={{
                    width: '100%',
                    background: submitting ? '#9E9E9E' : '#14A800',
                    color: 'white', border: 'none', padding: '14px',
                    borderRadius: '8px', cursor: submitting ? 'not-allowed' : 'pointer',
                    fontWeight: '700', fontSize: '0.95rem',
                    boxShadow: '0 4px 12px rgba(20,168,0,0.3)',
                  }}>
                    {submitting ? 'Envoi...' : 'Soumettre ma candidature'}
                  </button>
                </form>
              </div>
            )}

            {/* Candidature déjà envoyée */}
            {hasApplied && (
              <div style={{
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(20,168,0,0.3)',
                borderRadius: '16px', padding: '2rem',
                textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}>
                <div style={{
                  width: '48px', height: '48px',
                  background: '#E8F5E9', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1rem',
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14A800" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <div style={{ color: '#14A800', fontWeight: '700', fontSize: '1rem', marginBottom: '0.5rem' }}>
                  Candidature transmise
                </div>
                <p style={{ color: '#5E6D55', fontSize: '0.85rem', lineHeight: '1.6' }}>
                  Le client examine actuellement votre profil.
                </p>
              </div>
            )}

            {/* Info client */}
            {isClient && (
              <div style={{
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.85)',
                borderRadius: '16px', padding: '1.5rem',
                marginTop: hasApplied ? '1rem' : 0,
                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
              }}>
                <div style={{ color: '#9E9E9E', fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem' }}>
                  Votre mission
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '36px', height: '36px', background: '#14A800',
                    borderRadius: '50%', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', color: 'white', fontWeight: '700', fontSize: '14px',
                  }}>
                    {user?.nom?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight: '700', color: '#1A1A1A', fontSize: '0.9rem' }}>{user?.nom}</div>
                    <div style={{ color: '#14A800', fontSize: '0.75rem', fontWeight: '600' }}>Client</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}