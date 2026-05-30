// src/components/pages/AdminPage.jsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';

const TABS = ['Overview', 'Users', 'Audit Log'];

const AdminPage = () => {
  const { user } = useAuth();
  const [tab,    setTab]    = useState('Overview');
  const [stats,  setStats]  = useState(null);
  const [users,  setUsers]  = useState([]);
  const [audit,  setAudit]  = useState([]);
  const [loading,setLoading]= useState(false);

  useEffect(() => {
    apiService.get('/admin/stats').then(d=>setStats(d.data)).catch(()=>{});
  }, []);

  useEffect(() => {
    if (tab === 'Users') {
      setLoading(true);
      apiService.get('/admin/users').then(d=>{setUsers(d.data||[]);setLoading(false);}).catch(()=>setLoading(false));
    }
    if (tab === 'Audit Log') {
      setLoading(true);
      apiService.get('/admin/audit-logs').then(d=>{setAudit(d.data||[]);setLoading(false);}).catch(()=>setLoading(false));
    }
  }, [tab]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await apiService.patch(`/admin/users/${userId}/role`, { role: newRole });
      setUsers(prev => prev.map(u => u.id===userId ? {...u,role:newRole} : u));
    } catch(e) { alert(e.message||'Failed'); }
  };

  const handleStatusChange = async (userId, newStatus) => {
    try {
      await apiService.patch(`/admin/users/${userId}/status`, { status: newStatus });
      setUsers(prev => prev.map(u => u.id===userId ? {...u,status:newStatus} : u));
    } catch(e) { alert(e.message||'Failed'); }
  };

  return (
    <div style={{minHeight:'100vh',background:'var(--light)'}}>
      {/* Admin navbar */}
      <div style={{background:'var(--charcoal)',padding:'16px 32px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div style={{width:36,height:36,borderRadius:'50%',background:'var(--gold)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-serif)',fontWeight:900,color:'var(--forest)',fontSize:14}}>SAA</div>
          <span style={{color:'#fff',fontWeight:700,fontSize:15}}>Admin Panel</span>
        </div>
        <div style={{display:'flex',gap:16,alignItems:'center'}}>
          <span style={{color:'rgba(255,255,255,0.5)',fontSize:13}}>{user?.email}</span>
          <a href="/" style={{color:'var(--gold)',fontSize:13,textDecoration:'none'}}>← Back to Site</a>
        </div>
      </div>

      <div style={{display:'flex',minHeight:'calc(100vh - 68px)'}}>
        {/* Sidebar */}
        <div style={{width:200,background:'var(--forest)',padding:'24px 0',flexShrink:0}}>
          {TABS.map(t => (
            <button key={t} onClick={()=>setTab(t)}
              style={{display:'block',width:'100%',textAlign:'left',padding:'12px 24px',
                background:tab===t?'rgba(255,255,255,0.12)':'none',
                border:'none',color:tab===t?'var(--gold)':'var(--mist)',
                fontSize:14,fontWeight:500,cursor:'pointer',fontFamily:'var(--font-sans)',
                borderLeft:tab===t?`3px solid var(--gold)`:'3px solid transparent'}}>
              {t}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{flex:1,padding:40,overflowX:'auto'}}>
          {tab === 'Overview' && stats && (
            <div>
              <h2 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:24}}>Dashboard Overview</h2>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))',gap:16}}>
                {Object.entries({
                  'Active Users': stats.activeUsers,
                  'Published Articles': stats.publishedArticles,
                  'Published Resources': stats.publishedResources,
                  'Member States': stats.memberStates,
                  'Unread Enquiries': stats.unreadEnquiries,
                }).map(([label,val])=>(
                  <div key={label} className="card card-body" style={{textAlign:'center'}}>
                    <div style={{fontFamily:'var(--font-serif)',fontSize:'2rem',fontWeight:900,color:'var(--gold)',lineHeight:1}}>{val}</div>
                    <div style={{fontSize:12,color:'var(--mid)',marginTop:6}}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'Users' && (
            <div>
              <h2 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:24}}>User Management</h2>
              {loading ? <div className="spinner spinner-lg" style={{color:'var(--forest)'}} /> : (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Name</th><th>Email</th><th>Country</th>
                        <th>Role</th><th>Status</th><th>2FA</th><th>Last Login</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(u=>(
                        <tr key={u.id}>
                          <td style={{fontWeight:500}}>{u.first_name} {u.last_name}</td>
                          <td style={{fontSize:13,color:'var(--mid)'}}>{u.email}</td>
                          <td style={{fontSize:13}}>{u.country||'—'}</td>
                          <td>
                            <select value={u.role} onChange={e=>handleRoleChange(u.id,e.target.value)}
                              style={{fontSize:12,padding:'4px 8px',border:'1px solid #ddd',borderRadius:4,background:'#fff',fontFamily:'var(--font-sans)'}}>
                              {['public','member','admin','super_admin'].map(r=><option key={r} value={r}>{r}</option>)}
                            </select>
                          </td>
                          <td>
                            <select value={u.status} onChange={e=>handleStatusChange(u.id,e.target.value)}
                              style={{fontSize:12,padding:'4px 8px',border:'1px solid #ddd',borderRadius:4,background:'#fff',fontFamily:'var(--font-sans)'}}>
                              {['active','inactive','suspended'].map(s=><option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                          <td>{u.totp_enabled ? '✅' : '❌'}</td>
                          <td style={{fontSize:12,color:'var(--mid)'}}>{u.last_login ? new Date(u.last_login).toLocaleDateString() : 'Never'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === 'Audit Log' && (
            <div>
              <h2 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:24}}>Audit Log</h2>
              {loading ? <div className="spinner spinner-lg" style={{color:'var(--forest)'}} /> : (
                <div className="table-responsive">
                  <table className="table">
                    <thead><tr><th>Time</th><th>User</th><th>Action</th><th>Resource</th><th>IP</th></tr></thead>
                    <tbody>
                      {audit.map(a=>(
                        <tr key={a.id}>
                          <td style={{fontSize:12,color:'var(--mid)',whiteSpace:'nowrap'}}>{new Date(a.created_at).toLocaleString()}</td>
                          <td style={{fontSize:13}}>{a.user_email||'System'}</td>
                          <td><span className="badge badge-green">{a.action}</span></td>
                          <td style={{fontSize:13,color:'var(--mid)'}}>{a.resource||'—'}</td>
                          <td style={{fontSize:12,color:'var(--mid)'}}>{a.ip_address||'—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
