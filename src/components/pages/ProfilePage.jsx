// src/components/pages/ProfilePage.jsx
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';
import { authService } from '../../services/auth.service';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [form,    setForm]    = useState({ firstName: user?.firstName||'', lastName: user?.lastName||'', country: user?.country||'', organisation: user?.organisation||'' });
  const [saving,  setSaving]  = useState(false);
  const [saveMsg, setSaveMsg] = useState('');

  // 2FA state
  const [qrCode,    setQrCode]    = useState('');
  const [totpInput, setTotpInput] = useState('');
  const [setting2fa, setSetting2fa] = useState(false);
  const [twoFAMsg,  setTwoFAMsg]  = useState('');
  const [backupCodes, setBackupCodes] = useState([]);
  const [disablePass, setDisablePass] = useState('');

  const handleSave = async e => {
    e.preventDefault(); setSaving(true); setSaveMsg('');
    try {
      const res = await apiService.patch('/users/me', form);
      updateUser({ firstName: res.data.first_name, lastName: res.data.last_name, country: res.data.country, organisation: res.data.organisation });
      setSaveMsg('Profile updated successfully.');
    } catch { setSaveMsg('Update failed.'); }
    finally { setSaving(false); }
  };

  const handleSetup2FA = async () => {
    setSetting2fa(true); setTwoFAMsg('');
    try {
      const res = await apiService.post('/auth/2fa/setup');
      setQrCode(res.data.qrCodeDataUrl);
    } catch { setTwoFAMsg('Setup failed.'); setSetting2fa(false); }
  };

  const handleConfirm2FA = async e => {
    e.preventDefault(); setTwoFAMsg('');
    try {
      const res = await apiService.post('/auth/2fa/confirm', { totpCode: totpInput });
      setBackupCodes(res.data.backupCodes);
      setQrCode(''); setTotpInput('');
      updateUser({ totp_enabled: true });
      setTwoFAMsg('2FA enabled! Save your backup codes safely.');
    } catch { setTwoFAMsg('Invalid code. Try again.'); }
  };

  const handleDisable2FA = async e => {
    e.preventDefault(); setTwoFAMsg('');
    try {
      await authService.disable2FA(disablePass);
      updateUser({ totp_enabled: false });
      setDisablePass('');
      setTwoFAMsg('2FA has been disabled.');
    } catch { setTwoFAMsg('Incorrect password.'); }
  };

  return (
    <div style={{paddingTop:100,paddingBottom:80}}>
      <div className="container" style={{maxWidth:720}}>
        <h1 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:8}}>My Profile</h1>
        <p style={{color:'var(--mid)',marginBottom:40}}>{user?.email}</p>

        {/* Profile form */}
        <div className="card card-body" style={{marginBottom:32}}>
          <h2 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:24,fontSize:'1.2rem'}}>Personal Details</h2>
          {saveMsg && <div className={`alert alert-${saveMsg.includes('success')?'success':'error'}`}>{saveMsg}</div>}
          <form onSubmit={handleSave}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0 16px'}}>
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input className="form-control" value={form.firstName} onChange={e=>setForm(f=>({...f,firstName:e.target.value}))} />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input className="form-control" value={form.lastName} onChange={e=>setForm(f=>({...f,lastName:e.target.value}))} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Country</label>
              <input className="form-control" value={form.country} onChange={e=>setForm(f=>({...f,country:e.target.value}))} />
            </div>
            <div className="form-group">
              <label className="form-label">Organisation</label>
              <input className="form-control" value={form.organisation} onChange={e=>setForm(f=>({...f,organisation:e.target.value}))} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? <><span className="spinner" /> Saving…</> : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* 2FA section */}
        <div className="card card-body">
          <h2 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:8,fontSize:'1.2rem'}}>Two-Factor Authentication</h2>
          <p style={{color:'var(--mid)',marginBottom:20,fontSize:14}}>
            {user?.totp_enabled ? '✅ 2FA is currently enabled on your account.' : '⚠️ 2FA is not enabled. We strongly recommend enabling it.'}
          </p>
          {twoFAMsg && <div className={`alert alert-${twoFAMsg.includes('enabled')||twoFAMsg.includes('disabled')?'success':'error'}`}>{twoFAMsg}</div>}

          {backupCodes.length > 0 && (
            <div style={{background:'var(--cream)',borderRadius:'var(--radius-md)',padding:20,marginBottom:20}}>
              <p style={{fontWeight:700,color:'var(--forest)',marginBottom:12}}>⚠️ Save these backup codes now — they won't be shown again:</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
                {backupCodes.map((c,i)=><code key={i} style={{background:'#fff',padding:'6px 12px',borderRadius:4,fontSize:14,letterSpacing:2}}>{c}</code>)}
              </div>
            </div>
          )}

          {!user?.totp_enabled && !qrCode && (
            <button className="btn btn-secondary" onClick={handleSetup2FA} disabled={setting2fa}>
              {setting2fa ? <><span className="spinner" /> Setting up…</> : 'Enable 2FA'}
            </button>
          )}

          {qrCode && (
            <form onSubmit={handleConfirm2FA}>
              <p style={{marginBottom:16,fontSize:14,color:'var(--mid)'}}>Scan this QR code with your authenticator app (Google Authenticator, Authy, etc.), then enter the 6-digit code:</p>
              <img src={qrCode} alt="2FA QR Code" style={{width:200,height:200,marginBottom:20,border:'4px solid var(--cream)',borderRadius:8}} />
              <div className="form-group">
                <label className="form-label">Verification Code</label>
                <input className="form-control" value={totpInput} onChange={e=>setTotpInput(e.target.value)} maxLength={6} placeholder="000000" style={{letterSpacing:6,fontSize:20,maxWidth:180}} />
              </div>
              <button type="submit" className="btn btn-primary">Confirm &amp; Enable</button>
            </form>
          )}

          {user?.totp_enabled && backupCodes.length === 0 && (
            <form onSubmit={handleDisable2FA} style={{marginTop:12}}>
              <p style={{fontSize:13,color:'var(--mid)',marginBottom:12}}>To disable 2FA, enter your password to confirm:</p>
              <div style={{display:'flex',gap:10,alignItems:'flex-end'}}>
                <div className="form-group" style={{marginBottom:0,flex:1}}>
                  <input className="form-control" type="password" placeholder="Your password" value={disablePass} onChange={e=>setDisablePass(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-danger">Disable 2FA</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
