// src/components/auth/RegisterPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/auth.service';

const COUNTRIES = [
  'Angola','Botswana','Democratic Republic of Congo','Eswatini',
  'Lesotho','Malawi','Mozambique','Namibia','South Africa',
  'Tanzania','Zambia','Zimbabwe','Other',
];

const getStrength = (pw) => {
  let score = 0;
  if (pw.length >= 8)  score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return ['', 'weak', 'fair', 'good', 'strong'][score];
};

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', password: '',
    country: '', organisation: '',
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState(false);

  const strength = getStrength(form.password);

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.'); setLoading(false); return;
    }
    try {
      await authService.register(form);
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--forest)', marginBottom: 12 }}>
              Registration Successful
            </h2>
            <p style={{ color: 'var(--mid)', marginBottom: 24, lineHeight: 1.6 }}>
              A verification email has been sent to <strong>{form.email}</strong>.
              Please check your inbox and verify your account to proceed.
            </p>
            <Link to="/login" className="btn btn-primary">Go to Login</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={{ ...styles.card, maxWidth: 560 }}>
        <div style={styles.header}>
          <div style={styles.logo}>SAA</div>
          <h1 style={styles.title}>Request Portal Access</h1>
          <p style={styles.subtitle}>Create your SAA member account</p>
        </div>

        {error && <div className="alert alert-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            <div className="form-group">
              <label className="form-label">First Name <span className="required">*</span></label>
              <input className="form-control" name="firstName" required
                value={form.firstName} onChange={handleChange} placeholder="First name" />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name <span className="required">*</span></label>
              <input className="form-control" name="lastName" required
                value={form.lastName} onChange={handleChange} placeholder="Last name" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address <span className="required">*</span></label>
            <input className="form-control" type="email" name="email" required
              value={form.email} onChange={handleChange} placeholder="you@organisation.org" />
          </div>

          <div className="form-group">
            <label className="form-label">Country <span className="required">*</span></label>
            <select className="form-control" name="country" required
              value={form.country} onChange={handleChange}>
              <option value="">Select your country</option>
              {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Organisation</label>
            <input className="form-control" name="organisation"
              value={form.organisation} onChange={handleChange}
              placeholder="Ministry / Agency / Organisation" />
          </div>

          <div className="form-group">
            <label className="form-label">Password <span className="required">*</span></label>
            <input className="form-control" type="password" name="password" required
              value={form.password} onChange={handleChange} placeholder="Create a strong password" />
            {form.password && (
              <div>
                <div className={`password-strength strength-${strength}`}>
                  <div className="password-strength-bar" />
                </div>
                <span className="form-hint">
                  Strength: <strong>{strength}</strong> — Use uppercase, lowercase, numbers & symbols
                </span>
              </div>
            )}
          </div>

          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
            {loading ? <><span className="spinner" />  Creating account…</> : 'Create Account'}
          </button>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--mid)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--forest)', fontWeight: 600 }}>Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, var(--forest) 0%, #0d2518 100%)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '24px',
  },
  card: {
    background: 'var(--white)', borderRadius: 'var(--radius-lg)',
    padding: '48px 40px', width: '100%', boxShadow: 'var(--shadow-xl)',
  },
  header: { textAlign: 'center', marginBottom: 32 },
  logo: {
    width: 50, height: 50, borderRadius: '50%',
    background: 'var(--gold)', color: 'var(--forest)',
    fontFamily: 'var(--font-serif)', fontWeight: 900, fontSize: 20,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 16px',
  },
  title:    { fontSize: '1.4rem', color: 'var(--forest)', marginBottom: 6 },
  subtitle: { fontSize: '13px',   color: 'var(--mid)' },
};

export default RegisterPage;
