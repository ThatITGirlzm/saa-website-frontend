// src/components/pages/ResourcesPage.jsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const TYPE_ICONS = { report:'📊', toolkit:'🗂️', presentation:'📽️', policy_brief:'📘', multimedia:'🎥', dataset:'🗃️', other:'📄' };

const ResourcesPage = () => {
  const { isMember } = useAuth();
  const [resources, setResources] = useState([]);
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    fetch('/api/v1/resources', { headers: { Authorization: `Bearer ${localStorage.getItem('saa_access_token')||''}` } })
      .then(r => r.json())
      .then(d => { setResources(d.data||[]); setLoading(false); })
      .catch(()=>setLoading(false));
  }, []);

  return (
    <div style={{paddingTop:80}}>
      <div className="section" style={{background:'var(--forest)'}}>
        <div className="container">
          <div className="section-label" style={{color:'var(--sage)'}}>Knowledge Hub</div>
          <h1 className="section-title" style={{color:'#fff'}}>Resources &amp; <em style={{color:'var(--gold)'}}>Publications</em></h1>
          {!isMember && <p style={{color:'var(--mist)',marginTop:12,fontSize:13}}><em>Some resources are for registered members only. <a href="/register" style={{color:'var(--gold)'}}>Create an account</a> to access all materials.</em></p>}
        </div>
      </div>
      <div className="section">
        <div className="container">
          {loading ? (
            <div style={{textAlign:'center',padding:60}}><div className="spinner spinner-lg" style={{color:'var(--forest)'}} /></div>
          ) : (
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:20}}>
              {resources.map(r => (
                <a key={r.id} href={r.file_url || r.external_url || '#'} target="_blank" rel="noreferrer" style={{textDecoration:'none'}}>
                  <div className="card card-body card-hover reveal" style={{position:'relative'}}>
                    {r.members_only && <span className="badge badge-gold" style={{position:'absolute',top:16,right:16}}>Members Only</span>}
                    <div style={{width:48,height:48,background:'var(--mist)',borderRadius:'var(--radius-md)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.5rem',marginBottom:16}}>
                      {TYPE_ICONS[r.resource_type]||'📄'}
                    </div>
                    <h4 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:8,lineHeight:1.3}}>{r.title}</h4>
                    {r.description && <p style={{fontSize:'0.82rem',color:'var(--mid)',lineHeight:1.6}}>{r.description}</p>}
                    <span style={{display:'block',marginTop:14,fontSize:11,fontWeight:700,letterSpacing:'0.07em',textTransform:'uppercase',color:'var(--sage)'}}>
                      {r.resource_type?.replace('_',' ')}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;
