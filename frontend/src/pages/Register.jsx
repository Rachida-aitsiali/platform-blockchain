import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ nom: '', email: '', motDePasse: '', role: 'client' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await register(form);
      loginUser(res.data.user, res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || "Erreur d'inscription");
    } finally {
      setLoading(false);
    }
  };

  // Icônes SVG professionnelles
  const Icons = {
    client: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
    ),
    freelance: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
    )
  };

  return (
    <div style={{
      minHeight: '100vh', 
      background: 'transparent',
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem', 
      fontFamily: "'Inter', sans-serif",
    }}>
      <div style={{ width: '100%', maxWidth: '480px' }}>
        
        {/* Logo & Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div style={{
              display: 'inline-block', 
              background: '#14A800', 
              color: 'white',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: '800', 
              fontSize: '1.4rem',
              padding: '4px 16px', 
              borderRadius: '8px', 
              marginBottom: '1rem',
            }}>FreeLance</div>
          </Link>
          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '1.75rem', 
            fontWeight: '800', 
            color: '#1A1A1A',
          }}>Créer un compte gratuit</h1>
        </div>

        {/* Form Card */}
        <div style={{
          background: '#fff', 
          border: '1px solid #E0E0E0',
          borderRadius: '16px', 
          padding: '2rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
        }}>
          
          {/* Role Selector */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                { value: 'client', label: 'Client', desc: 'Je cherche des talents', icon: Icons.client },
                { value: 'freelance', label: 'Freelance', desc: 'Je propose mes services', icon: Icons.freelance },
              ].map(role => (
                <div 
                  key={role.value} 
                  onClick={() => setForm({ ...form, role: role.value })} 
                  style={{
                    position: 'relative',
                    background: '#fff',
                    border: `2px solid ${form.role === role.value ? '#14A800' : '#F0F0F0'}`,
                    borderRadius: '12px',
                    padding: '1.25rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'left',
                  }}
                >
                  {/* Radio indicator */}
                  <div style={{
                    position: 'absolute', top: '12px', right: '12px',
                    width: '16px', height: '16px', borderRadius: '50%',
                    border: `2px solid ${form.role === role.value ? '#14A800' : '#E0E0E0'}`,
                    background: form.role === role.value ? '#14A800' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {form.role === role.value && <div style={{ width: '6px', height: '6px', background: '#fff', borderRadius: '50%' }} />}
                  </div>

                  <div style={{ color: form.role === role.value ? '#14A800' : '#5E6D55', marginBottom: '12px' }}>
                    {role.icon}
                  </div>
                  <div style={{ color: '#1A1A1A', fontWeight: '700', fontSize: '0.95rem', marginBottom: '2px' }}>
                    {role.label}
                  </div>
                  <div style={{ color: '#5E6D55', fontSize: '0.75rem', lineHeight: '1.4' }}>
                    {role.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {error && (
            <div style={{
              background: '#FFF3F3', border: '1px solid #FFCDD2',
              borderRadius: '8px', padding: '12px', marginBottom: '1.5rem',
              color: '#C62828', fontSize: '0.875rem', textAlign: 'center',
            }}>{error}</div>
          )}

          <form onSubmit={handleSubmit}>
            {[
              { label: 'Nom complet', key: 'nom', type: 'text' },
              { label: 'Email', key: 'email', type: 'email' },
              { label: 'Mot de passe', key: 'motDePasse', type: 'password' },
            ].map(field => (
              <div key={field.key} style={{ marginBottom: '1.25rem' }}>
                <label style={{ 
                  display: 'block', 
                  color: '#1A1A1A', 
                  fontSize: '0.875rem', 
                  fontWeight: '600', 
                  marginBottom: '6px' 
                }}>
                  {field.label}
                </label>
                <input
                  type={field.type} 
                  placeholder=""
                  value={form[field.key]}
                  onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                  required
                  style={{
                    width: '100%', 
                    background: '#F7F7F5',
                    border: '1px solid #E0E0E0', 
                    borderRadius: '8px',
                    padding: '12px 14px', 
                    color: '#1A1A1A',
                    fontSize: '0.95rem', 
                    outline: 'none', 
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => e.target.style.borderColor = '#14A800'}
                  onBlur={e => e.target.style.borderColor = '#E0E0E0'}
                />
              </div>
            ))}

            <button type="submit" disabled={loading} style={{
              width: '100%',
              background: loading ? '#9E9E9E' : '#14A800',
              color: 'white', 
              border: 'none',
              padding: '14px', 
              borderRadius: '30px',
              fontSize: '1rem', 
              fontWeight: '700',
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '0.5rem',
              boxShadow: '0 4px 12px rgba(20,168,0,0.2)',
            }}>
              {loading ? 'Traitement...' : 'Créer mon compte'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#5E6D55', fontSize: '0.875rem' }}>
            Déjà un compte ?{' '}
            <Link to="/login" style={{ color: '#14A800', fontWeight: '700', textDecoration: 'none' }}>
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}