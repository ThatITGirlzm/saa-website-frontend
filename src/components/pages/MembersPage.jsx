// src/components/pages/MembersPage.jsx
import React, { useEffect, useState } from 'react';

const MembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/v1/members')
      .then(r => r.json())
      .then(d => { setMembers(d.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div style={{paddingTop:80}}>
      <div className="section" style={{background:'var(--forest)'}}>
        <div className="container">
          <div className="section-label" style={{color:'var(--sage)'}}>Alliance Membership</div>
          <h1 className="section-title" style={{color:'#fff'}}>Member <em style={{color:'var(--gold)'}}>States</em></h1>
          <p style={{color:'var(--mist)',maxWidth:520,marginTop:12,lineHeight:1.7}}>
            The Alliance currently brings together {members.length || 11} nations across the SADC region.
          </p>
        </div>
      </div>
      <div className="section">
        <div className="container">
          {loading ? (
            <div style={{textAlign:'center',padding:60}}><div className="spinner spinner-lg" style={{color:'var(--forest)'}} /></div>
          ) : (
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:20}}>
              {members.map(m => (
                <div key={m.id} className="card card-body card-hover reveal" style={{display:'flex',alignItems:'center',gap:16}}>
                  <span style={{fontSize:40}}>{m.flag_emoji}</span>
                  <div>
                    <h3 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',fontSize:'1.1rem'}}>{m.name}</h3>
                    <p style={{fontSize:12,color:'var(--mid)',marginTop:2}}>{m.region}</p>
                    {m.joined_at && <p style={{fontSize:11,color:'var(--sage)',marginTop:2}}>Joined {new Date(m.joined_at).toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MembersPage;
