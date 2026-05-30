// src/components/auth/LoginPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const LoginPage = () => {
  const { login, verify2FA } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const from      = location.state?.from?.pathname || '/dashboard';

  const [step,         setStep]         = useState('credentials'); // 'credentials' | '2fa'
  const [preAuthToken, setPreAuthToken] = useState('');
  const [isBackupCode, setIsBackupCode] = useState(false);
  const [form,  setForm]   = useState({ email: '', password: '' });
  const [totp,  setTotp]   = useState('');
  const [error, setError]  = useState('');
  const [loading, setLoading] = useState(false);

  const handleCredentials = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const result = await login(form.email, form.password);
      if (result.requires2FA) {
        setPreAuthToken(result.preAuthToken);
        setStep('2fa');
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handle2FA = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await verify2FA(preAuthToken, totp, isBackupCode);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.header}>
          <div style={styles.logo}>SAA</div>
          <h1 style={styles.title}>
            {step === 'credentials' ? 'Member Portal' : 'Two-Factor Verification'}
          </h1>
          <p style={styles.subtitle}>
            {step === 'credentials'
              ? 'Southern Africa Alliance on Carbon Markets & Climate Finance'
              : 'Enter the 6-digit code from your authenticator app'}
          </p>
        </div>

        {error && (
          <div className="alert alert-error" style={{ margin: '0 0 20px' }}>
            ⚠️ {error}
          </div>
        )}

        {step === 'credentials' ? (
          <form onSubmit={handleCredentials}>
            <div className="form-group">
              <label className="form-label">Email Address <span className="required">*</span></label>
              <input
                type="email" className="form-control" required
                placeholder="you@organisation.org"
                value={form.email}
                onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password <span className="required">*</span></label>
              <input
                type="password" className="form-control" required
                placeholder="Your password"
                value={form.password}
                onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
              />
            </div>
            <div style={styles.forgotRow}>
              <Link to="/forgot-password" style={styles.forgotLink}>Forgot password?</Link>
            </div>
            <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
              {loading ? <><span className="spinner" />  Signing in…</> : 'Sign In'}
            </button>
            <p style={styles.registerText}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: 'var(--forest)', fontWeight: 600 }}>Request access</Link>
            </p>
          </form>
        ) : (
          <form onSubmit={handle2FA}>
            <div className="form-group">
              <label className="form-label">
                {isBackupCode ? 'Backup Code' : 'Authenticator Code'} <span className="required">*</span>
              </label>
              <input
                type="text" className="form-control"
                placeholder={isBackupCode ? 'XXXX-XXXX' : '000 000'}
                value={totp} required
                onChange={(e) => setTotp(e.target.value)}
                style={{ letterSpacing: '4px', textAlign: 'center', fontSize: '20px' }}
                autoFocus
                maxLength={isBackupCode ? 9 : 6}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
              {loading ? <><span className="spinner" />  Verifying…</> : 'Verify'}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-full"
              style={{ marginTop: 8 }}
              onClick={() => setIsBackupCode(v => !v)}
            >
              {isBackupCode ? '← Use authenticator app instead' : 'Use a backup code instead'}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-full"
              style={{ marginTop: 4, color: 'var(--mid)' }}
              onClick={() => { setStep('credentials'); setError(''); }}
            >
              ← Back to login
            </button>
          </form>
        )}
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
    background: 'var(--white)',
    borderRadius: 'var(--radius-lg)',
    padding: '48px 40px',
    width: '100%', maxWidth: '440px',
    boxShadow: 'var(--shadow-xl)',
  },
  header: { textAlign: 'center', marginBottom: '32px' },
  logo: {
    width: 56, height: 56, borderRadius: '50%',
    background: 'var(--gold)', color: 'var(--forest)',
    fontFamily: 'var(--font-serif)', fontWeight: 900, fontSize: 22,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 16px',
  },
  title:    { fontSize: '1.5rem', color: 'var(--forest)', marginBottom: 6 },
  subtitle: { fontSize: '13px',   color: 'var(--mid)',    lineHeight: 1.5 },
  forgotRow: { display: 'flex', justifyContent: 'flex-end', marginBottom: '16px', marginTop: '-8px' },
  forgotLink: { fontSize: '13px', color: 'var(--moss)', textDecoration: 'none' },
  registerText: { textAlign: 'center', marginTop: '20px', fontSize: '13px', color: 'var(--mid)' },
};

export default LoginPage;
