import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMissions } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useWeb3 } from '../context/Web3Context';  // ← AJOUTER
import {
  creerMission, validerTravail,
  annulerMission, getMissionInfo
} from '../services/blockchain';                   // ← AJOUTER

const Icons = {
  Briefcase: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>,
  Clock: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>,
  Check: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>,
  Users: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
  Empty: () => <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#E0E0E0" strokeWidth="1"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>,
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Bonjour';
  if (h < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

export default function Dashboard() {
  const { user } = useAuth();
  const { compte, connecter } = useWeb3();  // ← AJOUTER

  const [myProjects, setMyProjects]   = useState([]);
  const [allProjects, setAllProjects] = useState([]);
  const [loading, setLoading]         = useState(true);

  // ── États blockchain (nouveaux) ──
  const [adresseFreelance, setAdresseFreelance] = useState('');
  const [montantETH,       setMontantETH]       = useState('');
  const [missionInfo,      setMissionInfo]      = useState(null);
  const [blockMsg,         setBlockMsg]         = useState('');
  const [blockLoad,        setBlockLoad]        = useState(false);

  useEffect(() => { fetchData(); }, []);

  // Charge les infos blockchain si wallet connecté
  useEffect(() => {
    if (compte) chargerMissionInfo();
  }, [compte]);

  const fetchData = async () => {
    try {
      const res = await getMissions();
      const all = res.data;
      setAllProjects(all);
      if (user?.role === 'client') {
        setMyProjects(all.filter(p => p.client?._id === user.id || p.client === user.id));
      } else {
       // Par ceci (avec vérification null) :
setMyProjects(all.filter(p =>
  p.candidatures?.some(c => 
    c.freelance && (c.freelance?._id === user?.id || c.freelance === user?.id)
  ) ||
  (p.freelanceChoisi && (p.freelanceChoisi === user?.id || p.freelanceChoisi?._id === user?.id))
));
      }
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const chargerMissionInfo = async () => {
    const info = await getMissionInfo();
    setMissionInfo(info);
  };

  const handleCreerMission = async () => {
    if (!adresseFreelance || !montantETH) {
      setBlockMsg('❌ Remplissez tous les champs !'); return;
    }
    setBlockLoad(true);
    setBlockMsg('⏳ Transaction en cours...');
    const ok = await creerMission(adresseFreelance, montantETH);
    setBlockMsg(ok ? '✅ Fonds bloqués dans le contrat !' : '❌ Erreur lors de la transaction.');
    if (ok) await chargerMissionInfo();
    setBlockLoad(false);
  };

  const handleValider = async () => {
    setBlockLoad(true);
    setBlockMsg('⏳ Validation en cours...');
    const ok = await validerTravail();
    setBlockMsg(ok ? '✅ Freelance payé avec succès !' : '❌ Erreur lors de la validation.');
    if (ok) await chargerMissionInfo();
    setBlockLoad(false);
  };

  const handleAnnuler = async () => {
    setBlockLoad(true);
    setBlockMsg('⏳ Annulation en cours...');
    const ok = await annulerMission();
    setBlockMsg(ok ? '✅ Mission annulée, remboursé !' : '❌ Erreur lors de l\'annulation.');
    if (ok) await chargerMissionInfo();
    setBlockLoad(false);
  };

  const stats = user?.role === 'client' ? [
    { label: 'Mes missions', value: myProjects.length, icon: <Icons.Briefcase />, color: '#14A800', bg: '#E8F5E9' },
    { label: 'En cours', value: myProjects.filter(p => p.statut === 'en_cours').length, icon: <Icons.Clock />, color: '#F59E0B', bg: '#FFF8E1' },
    { label: 'Terminées', value: myProjects.filter(p => p.statut === 'terminé').length, icon: <Icons.Check />, color: '#1565C0', bg: '#E3F2FD' },
    { label: 'Candidatures reçues', value: myProjects.reduce((acc, p) => acc + (p.candidatures?.length || 0), 0), icon: <Icons.Users />, color: '#7B1FA2', bg: '#F3E5F5' },
  ] : [
    { label: 'Mes candidatures', value: myProjects.length, icon: <Icons.Briefcase />, color: '#14A800', bg: '#E8F5E9' },
    { label: 'En cours', value: myProjects.filter(p => p.statut === 'en_cours').length, icon: <Icons.Clock />, color: '#F59E0B', bg: '#FFF8E1' },
    { label: 'Missions ouvertes', value: allProjects.length, icon: <Icons.Check />, color: '#1565C0', bg: '#E3F2FD' },
    { label: 'Ma note', value: user?.note > 0 ? `${user.note}/5` : 'N/A', icon: <Icons.Users />, color: '#F59E0B', bg: '#FFF8E1' },
  ];

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long'
  });

  // Couleur selon état de la mission blockchain
  const couleurEtat = (etat) => ({
    EnAttente: '#F59E0B', EnCours: '#14A800',
    Terminee:  '#1565C0', Annulee: '#E53935'
  }[etat] || '#888');

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>

      {/* ===== HEADER ===== */}
      {/* -- identique à votre code original -- */}
      <div style={{ background: 'transparent', padding: '2.5rem 2rem 2rem' }}>
        <div style={{
          maxWidth: '1100px', margin: '0 auto',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', gap: '1rem',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.6rem' }}>
              <span style={{
                background: 'rgba(20,168,0,0.12)', color: '#14A800',
                fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase',
                letterSpacing: '1.5px', padding: '3px 10px',
                borderRadius: '20px', border: '1px solid rgba(20,168,0,0.25)',
              }}>
                {user?.role === 'client' ? 'Espace Client' : 'Espace Freelance'}
              </span>
              <span style={{ color: 'rgba(30,30,30,0.45)', fontSize: '0.78rem', fontWeight: '500' }}>
                {today.charAt(0).toUpperCase() + today.slice(1)}
              </span>
            </div>
            <h1 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              fontWeight: '800', color: '#1A1A1A', margin: 0, lineHeight: '1.2',
            }}>
              {getGreeting()} {user?.nom}
            </h1>
            <p style={{ color: 'rgba(30,30,30,0.5)', fontSize: '0.88rem', marginTop: '0.4rem', fontWeight: '400' }}>
              {user?.role === 'client'
                ? `${myProjects.filter(p => p.statut === 'ouvert').length} mission(s) ouverte(s) en attente de candidatures.`
                : `${allProjects.length} missions disponibles vous attendent.`}
            </p>
          </div>
          <Link
            to={user?.role === 'client' ? '/create-project' : '/projects'}
            style={{
              background: '#14A800', color: 'white', textDecoration: 'none',
              padding: '12px 28px', borderRadius: '10px', fontWeight: '700',
              fontSize: '0.95rem', whiteSpace: 'nowrap',
              boxShadow: '0 4px 14px rgba(20,168,0,0.35)',
            }}
          >
            {user?.role === 'client' ? 'Nouvelle mission' : 'Trouver des missions'}
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem 2rem' }}>

        {/* ===== STATS ===== */}
        {/* -- identique à votre code original -- */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem', marginBottom: '2.5rem',
        }}>
          {stats.map((stat, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.85)',
              borderRadius: '16px', padding: '1.5rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.07)', transition: 'transform 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                color: stat.color, background: stat.bg, width: '42px', height: '42px',
                borderRadius: '12px', display: 'flex', alignItems: 'center',
                justifyContent: 'center', marginBottom: '1rem',
              }}>{stat.icon}</div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#1A1A1A', lineHeight: '1' }}>
                {loading ? '—' : stat.value}
              </div>
              <div style={{ color: '#5E6D55', fontSize: '0.85rem', fontWeight: '500', marginTop: '6px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* ===== LISTE PROJETS ===== */}
        {/* -- identique à votre code original -- */}
        <div style={{
          background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.85)',
          borderRadius: '16px', overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.07)', marginBottom: '2.5rem',
        }}>
          <div style={{
            padding: '1.25rem 1.5rem', background: 'rgba(255,255,255,0.4)',
            borderBottom: '1px solid rgba(0,0,0,0.05)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '700', color: '#1A1A1A', fontSize: '1rem', margin: 0 }}>
              {user?.role === 'client' ? 'Mes missions' : 'Mes candidatures'}
            </h2>
            {!loading && myProjects.length > 0 && (
              <span style={{ background: '#E8F5E9', color: '#14A800', fontSize: '0.75rem', fontWeight: '700', padding: '3px 10px', borderRadius: '20px' }}>
                {myProjects.length} au total
              </span>
            )}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#9E9E9E' }}>Chargement...</div>
          ) : myProjects.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
              <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}><Icons.Empty /></div>
              <h3 style={{ color: '#1A1A1A', marginBottom: '0.5rem', fontSize: '1.2rem', fontWeight: '700' }}>
                Aucune activité pour le moment
              </h3>
              <p style={{ color: '#5E6D55', fontSize: '0.95rem', maxWidth: '300px', margin: '0 auto 2rem' }}>
                {user?.role === 'client' ? 'Commencez par publier votre premier projet.' : 'Explorez les projets disponibles et envoyez vos propositions.'}
              </p>
              {user?.role === 'client' && (
                <Link to="/create-project" style={{ background: '#14A800', color: 'white', textDecoration: 'none', padding: '12px 32px', borderRadius: '8px', fontWeight: '600' }}>
                  Créer une mission
                </Link>
              )}
            </div>
          ) : (
            myProjects.map((project, i) => (
              <Link key={project._id} to={`/projects/${project._id}`} style={{
                textDecoration: 'none', display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', padding: '1.25rem 1.5rem', gap: '1rem', flexWrap: 'wrap',
                borderBottom: i < myProjects.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none',
                transition: 'background 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(20,168,0,0.04)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ flex: 1 }}>
                  <h3 style={{ color: '#1A1A1A', fontWeight: '700', marginBottom: '6px', fontSize: '0.95rem' }}>
                    {project.titre}
                  </h3>
                  <div style={{ display: 'flex', gap: '1.5rem', color: '#5E6D55', fontSize: '0.82rem', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: '700', color: '#14A800' }}>{project.budget} Dh</span>
                    <span>{project.candidatures?.length || 0} proposition(s)</span>
                    {project.categorie && <span>{project.categorie}</span>}
                  </div>
                </div>
                <span style={{
                  background: project.statut === 'ouvert' ? '#E8F5E9' : project.statut === 'en_cours' ? '#FFF8E1' : '#F5F5F5',
                  color: project.statut === 'ouvert' ? '#14A800' : project.statut === 'en_cours' ? '#F59E0B' : '#757575',
                  padding: '6px 14px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: '700',
                  textTransform: 'uppercase', whiteSpace: 'nowrap', letterSpacing: '0.5px',
                }}>
                  {project.statut === 'ouvert' ? 'Ouvert' : project.statut === 'en_cours' ? 'En cours' : 'Terminé'}
                </span>
              </Link>
            ))
          )}
        </div>

        {/* ===== SECTION BLOCKCHAIN (nouvelle) ===== */}
        <div style={{
          background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.85)',
          borderRadius: '16px', overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
        }}>
          {/* Header */}
          <div style={{
            padding: '1.25rem 1.5rem', background: 'rgba(255,255,255,0.4)',
            borderBottom: '1px solid rgba(0,0,0,0.05)',
            display: 'flex', alignItems: 'center', gap: '10px',
          }}>
            <span style={{ fontSize: '1.2rem' }}>🔗</span>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '700', color: '#1A1A1A', fontSize: '1rem', margin: 0 }}>
              Paiement décentralisé
            </h2>
            {compte && (
              <span style={{
                marginLeft: 'auto', background: 'rgba(20,168,0,0.12)',
                color: '#14A800', fontSize: '0.72rem', fontWeight: '700',
                padding: '3px 10px', borderRadius: '20px',
                border: '1px solid rgba(20,168,0,0.25)',
              }}>
                ● {compte.slice(0, 6)}...{compte.slice(-4)}
              </span>
            )}
          </div>

          <div style={{ padding: '1.5rem' }}>

            {/* Wallet non connecté */}
            {!compte ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <p style={{ color: '#5E6D55', marginBottom: '1.2rem', fontSize: '0.9rem' }}>
                  Connectez MetaMask pour sécuriser vos paiements sur la blockchain.
                </p>
                <button onClick={connecter} style={{
                  background: '#14A800', color: 'white', border: 'none',
                  padding: '12px 32px', borderRadius: '10px',
                  cursor: 'pointer', fontWeight: '700', fontSize: '0.95rem',
                  boxShadow: '0 4px 14px rgba(20,168,0,0.3)',
                }}>
                  🦊 Connecter MetaMask
                </button>
              </div>

            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>

                {/* ── Gauche : Créer une mission ── */}
                {user?.role === 'client' && (
                  <div>
                    <h3 style={{ fontWeight: '700', color: '#1A1A1A', fontSize: '0.9rem', marginBottom: '1rem' }}>
                      🚀 Bloquer le paiement
                    </h3>

                    <label style={{ display: 'block', color: '#5E6D55', fontSize: '0.8rem', marginBottom: '4px' }}>
                      Adresse wallet du freelance
                    </label>
                    <input
                      value={adresseFreelance}
                      onChange={e => setAdresseFreelance(e.target.value)}
                      placeholder="0x..."
                      style={{
                        width: '100%', padding: '10px 12px', borderRadius: '8px',
                        border: '1px solid rgba(0,0,0,0.12)', background: 'rgba(255,255,255,0.8)',
                        fontSize: '0.85rem', marginBottom: '12px', boxSizing: 'border-box',
                        fontFamily: 'monospace',
                      }}
                    />

                    <label style={{ display: 'block', color: '#5E6D55', fontSize: '0.8rem', marginBottom: '4px' }}>
                      Montant (ETH)
                    </label>
                    <input
                      type="number"
                      value={montantETH}
                      onChange={e => setMontantETH(e.target.value)}
                      placeholder="ex: 0.5"
                      style={{
                        width: '100%', padding: '10px 12px', borderRadius: '8px',
                        border: '1px solid rgba(0,0,0,0.12)', background: 'rgba(255,255,255,0.8)',
                        fontSize: '0.85rem', marginBottom: '16px', boxSizing: 'border-box',
                      }}
                    />

                    <button
                      onClick={handleCreerMission}
                      disabled={blockLoad}
                      style={{
                        width: '100%', background: '#14A800', color: 'white',
                        border: 'none', padding: '12px', borderRadius: '8px',
                        cursor: blockLoad ? 'not-allowed' : 'pointer',
                        fontWeight: '700', fontSize: '0.9rem',
                        opacity: blockLoad ? 0.7 : 1,
                      }}
                    >
                      💰 {blockLoad ? 'En cours...' : 'Bloquer les fonds'}
                    </button>
                  </div>
                )}

                {/* ── Droite : État de la mission ── */}
                <div>
                  <h3 style={{ fontWeight: '700', color: '#1A1A1A', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    📊 État du contrat
                  </h3>

                  {missionInfo ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div style={infoStyle}>
                        <span style={labelStyle}>Client</span>
                        <span style={valueStyle}>{missionInfo.client.slice(0, 8)}...{missionInfo.client.slice(-4)}</span>
                      </div>
                      <div style={infoStyle}>
                        <span style={labelStyle}>Freelance</span>
                        <span style={valueStyle}>{missionInfo.freelance.slice(0, 8)}...{missionInfo.freelance.slice(-4)}</span>
                      </div>
                      <div style={infoStyle}>
                        <span style={labelStyle}>Montant</span>
                        <span style={{ ...valueStyle, color: '#14A800', fontWeight: '700' }}>
                          {missionInfo.montant} ETH
                        </span>
                      </div>
                      <div style={infoStyle}>
                        <span style={labelStyle}>État</span>
                        <span style={{
                          background: `${couleurEtat(missionInfo.etat)}18`,
                          color: couleurEtat(missionInfo.etat),
                          padding: '3px 10px', borderRadius: '20px',
                          fontSize: '0.75rem', fontWeight: '700',
                        }}>
                          {missionInfo.etat}
                        </span>
                      </div>

                      {/* Boutons d'action (seulement si EnCours ET client) */}
                      {missionInfo.etat === 'EnCours' && user?.role === 'client' && (
                        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                          <button onClick={handleValider} disabled={blockLoad} style={{
                            flex: 1, background: '#14A800', color: 'white', border: 'none',
                            padding: '10px', borderRadius: '8px', cursor: 'pointer',
                            fontWeight: '700', fontSize: '0.82rem',
                          }}>
                            ✅ Valider
                          </button>
                          <button onClick={handleAnnuler} disabled={blockLoad} style={{
                            flex: 1, background: '#E53935', color: 'white', border: 'none',
                            padding: '10px', borderRadius: '8px', cursor: 'pointer',
                            fontWeight: '700', fontSize: '0.82rem',
                          }}>
                            ❌ Annuler
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p style={{ color: '#9E9E9E', fontSize: '0.85rem', marginTop: '8px' }}>
                      Aucune mission blockchain active pour le moment.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Message de statut */}
            {blockMsg && (
              <div style={{
                marginTop: '1.2rem', padding: '12px 16px',
                background: blockMsg.startsWith('✅') ? 'rgba(20,168,0,0.08)' : blockMsg.startsWith('⏳') ? 'rgba(245,158,11,0.08)' : 'rgba(229,57,53,0.08)',
                border: `1px solid ${blockMsg.startsWith('✅') ? 'rgba(20,168,0,0.2)' : blockMsg.startsWith('⏳') ? 'rgba(245,158,11,0.2)' : 'rgba(229,57,53,0.2)'}`,
                borderRadius: '8px', color: '#1A1A1A',
                fontSize: '0.88rem', fontWeight: '500',
              }}>
                {blockMsg}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

// Styles utilitaires pour les lignes d'info
const infoStyle = {
  display: 'flex', justifyContent: 'space-between',
  alignItems: 'center', padding: '8px 12px',
  background: 'rgba(0,0,0,0.02)', borderRadius: '8px',
};
const labelStyle = { color: '#5E6D55', fontSize: '0.8rem', fontWeight: '500' };
const valueStyle = { color: '#1A1A1A', fontSize: '0.82rem', fontFamily: 'monospace' };