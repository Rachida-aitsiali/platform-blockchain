import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  const stats = [
    { value: '12 000+', label: 'Freelances actifs' },
    { value: '8 000+', label: 'Missions postées' },
    { value: '99%', label: 'Paiements sécurisés' },
    { value: '50+', label: 'Pays couverts' },
  ];

  const categories = [
    { icon: 'https://cdn-icons-png.flaticon.com/512/2010/2010990.png', label: 'Développement Web', count: '1 200+' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/1055/1055666.png', label: 'Design & Créatif', count: '800+' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/2586/2586488.png', label: 'Mobile', count: '600+' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/1998/1998087.png', label: 'Marketing', count: '900+' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/2593/2593549.png', label: 'Rédaction', count: '700+' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/2091/2091665.png', label: 'Blockchain', count: '400+' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/2103/2103633.png', label: 'Intelligence Artificielle', count: '500+' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/2438/2438078.png', label: 'Cybersécurité', count: '300+' },
  ];

  const howItWorks = [
    { step: '1', icon: 'https://cdn-icons-png.flaticon.com/512/3503/3503827.png', title: 'Postez votre mission', desc: 'Décrivez votre projet et fixez votre budget en quelques minutes.' },
    { step: '2', icon: 'https://cdn-icons-png.flaticon.com/512/3126/3126647.png', title: 'Recevez des offres', desc: 'Des freelances qualifiés vous envoient leurs candidatures rapidement.' },
    { step: '3', icon: 'https://cdn-icons-png.flaticon.com/512/1162/1162901.png', title: 'Choisissez et payez', desc: 'Sélectionnez le meilleur profil et payez via smart contract sécurisé.' },
    { step: '4', icon: 'https://cdn-icons-png.flaticon.com/512/1444/1444324.png', title: 'Évaluez le travail', desc: 'Validez la livraison et laissez une note pour la communauté.' },
  ];

  return (
    <div style={{ background: 'transparent', fontFamily: "'Inter', sans-serif" }}>

      {/* ===== HERO ===== */}
      <section style={{
        position: 'relative',
        padding: '5rem 2rem 4rem',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        overflow: 'hidden',
        minHeight: '620px',
        display: 'flex',
        alignItems: 'center',
      }}>
        <div style={{
          maxWidth: '1100px', margin: '0 auto', width: '100%',
          position: 'relative', zIndex: 2,
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '4rem', alignItems: 'center',
        }}>
          {/* GAUCHE — Texte */}
          <div>
            <h1 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: '800', lineHeight: '1.2',
              color: '#1A1A1A', marginBottom: '1.25rem',
            }}>
              Trouvez le talent
              <span style={{ color: '#14A800' }}> parfait </span>
              pour votre projet
            </h1>
            <p style={{
              color: '#5E6D55', fontSize: '1.05rem',
              lineHeight: '1.7', marginBottom: '2rem', maxWidth: '480px',
            }}>
              La première plateforme freelance décentralisée au Maroc. Paiements sécurisés, sans intermédiaire, sans commission cachée.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/projects" style={{
                background: '#14A800', color: 'white',
                textDecoration: 'none', padding: '14px 28px',
                borderRadius: '30px', fontSize: '1rem', fontWeight: '600',
                boxShadow: '0 4px 15px rgba(20,168,0,0.3)',
              }}>Trouver une mission</Link>
              <Link to={user ? '/create-project' : '/register'} style={{
                background: 'transparent', color: '#14A800',
                textDecoration: 'none', padding: '14px 28px',
                borderRadius: '30px', fontSize: '1rem', fontWeight: '600',
                border: '2px solid #14A800',
              }}>Poster une mission</Link>
            </div>
          </div>

          {/* DROITE — Vidéo dans un cadre */}
          <div style={{ position: 'relative' }}>
            <div style={{
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              border: '3px solid rgba(20,168,0,0.2)',
              position: 'relative',
            }}>
              <video autoPlay muted loop playsInline style={{
                width: '100%', height: '360px',
                objectFit: 'cover', display: 'block',
              }}>
                <source src="/video.mp4" type="video/mp4" />
              </video>

              {/* Badge en bas de la vidéo */}
              <div style={{
                position: 'absolute', bottom: '16px', left: '16px', right: '16px',
                background: 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(8px)',
                borderRadius: '12px', padding: '12px 16px',
                display: 'flex', alignItems: 'center', gap: '12px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
              }}>
                <div style={{
                  width: '36px', height: '36px', background: '#14A800',
                  borderRadius: '50%', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', color: 'white', fontWeight: '700', flexShrink: 0,
                }}>A</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', fontSize: '0.85rem', color: '#1A1A1A' }}>
                    Amina E. — Développeuse Full Stack
                  </div>
                  <div style={{ color: '#14A800', fontSize: '0.75rem', marginTop: '2px' }}>
                    ✓ Mission acceptée · 500 Dh sécurisés
                  </div>
                </div>
                <div style={{
                  background: '#E8F5E9', color: '#14A800',
                  fontSize: '0.7rem', fontWeight: '700',
                  padding: '4px 10px', borderRadius: '20px',
                }}>En cours</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section style={{ background: 'transparent', borderBottom: '1px solid rgba(0,0,0,0.08)', padding: '2.5rem 2rem' }}>
        <div style={{
          maxWidth: '1100px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2rem', textAlign: 'center',
        }}>
          {stats.map(stat => (
            <div key={stat.label}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '2rem', fontWeight: '800', color: '#14A800' }}>{stat.value}</div>
              <div style={{ color: '#5E6D55', fontSize: '0.9rem', marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section style={{ background: 'transparent', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.8rem', fontWeight: '800', color: '#1A1A1A', marginBottom: '0.5rem' }}>
            Explorer par catégorie
          </h2>
          <p style={{ color: '#5E6D55', marginBottom: '2.5rem' }}>Des milliers de freelances dans tous les domaines</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {categories.map(cat => (
              <Link to="/projects" key={cat.label} style={{
                textDecoration: 'none',
                background: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.9)',
                borderRadius: '12px', padding: '1.5rem',
                transition: 'all 0.2s', display: 'block',
              }}>
                <img src={cat.icon} style={{ width: '40px', marginBottom: '0.75rem' }} alt={cat.label} />
                <div style={{ color: '#1A1A1A', fontWeight: '600', fontSize: '0.9rem', marginBottom: '4px' }}>{cat.label}</div>
                <div style={{ color: '#14A800', fontSize: '0.8rem', fontWeight: '500' }}>{cat.count} freelances</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMMENT CA MARCHE ===== */}
      <section style={{ background: 'transparent', padding: '5rem 2rem', borderTop: '1px solid rgba(0,0,0,0.08)', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.8rem', fontWeight: '800', color: '#1A1A1A', marginBottom: '0.5rem', textAlign: 'center' }}>
            Comment ça marche ?
          </h2>
          <p style={{ color: '#5E6D55', textAlign: 'center', marginBottom: '3rem' }}>Simple, rapide et 100% sécurisé</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
            {howItWorks.map((item) => (
              <div key={item.step} style={{
                textAlign: 'center',
                background: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(8px)',
                borderRadius: '16px', padding: '2rem',
                border: '1px solid rgba(255,255,255,0.9)',
              }}>
                <div style={{
                  width: '60px', height: '60px', background: '#E8F5E9',
                  borderRadius: '50%', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', margin: '0 auto 1rem',
                }}>
                  <img src={item.icon} style={{ width: '30px' }} alt={item.title} />
                </div>
                <div style={{
                  background: '#14A800', color: 'white',
                  width: '24px', height: '24px', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 0.75rem', fontSize: '0.75rem', fontWeight: '700',
                }}>{item.step}</div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '700', color: '#1A1A1A', marginBottom: '0.5rem', fontSize: '1rem' }}>{item.title}</h3>
                <p style={{ color: '#5E6D55', fontSize: '0.875rem', lineHeight: '1.6' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{
        background: 'transparent',
        borderTop: '1px solid rgba(0,0,0,0.08)',
        padding: '2rem', textAlign: 'center',
        color: '#5E6D55', fontSize: '0.875rem',
      }}>
        © 2026 FreeLance — Plateforme de services professionnels Maroc
      </footer>
    </div>
  );
}