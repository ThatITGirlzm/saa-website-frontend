// src/components/pages/DashboardPage.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';

const DashboardPage = () => {
  const { user, isAdmin } = useAuth();
  const [stats,   setStats]   = useState(null);
  const [news,    setNews]    = useState([]);

  useEffect(() => {
    if (isAdmin) {
      apiService.get('/admin/stats').then(d => setStats(d.data)).catch(()=>{});
    }
    apiService.get('/news?limit=3').then(d => setNews(d.data||[])).catch(()=>{});
  }, [isAdmin]);

  return (
    <div style={{paddingTop:100,paddingBottom:80}}>
      <div className="container">
        <h1 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',fontSize:'2rem',marginBottom:4}}>
          Welcome back, {user?.firstName}
        </h1>
        <p style={{color:'var(--mid)',marginBottom:40}}>
          {user?.organisation && `${user.organisation} · `}{user?.country}
        </p>

        {isAdmin && stats && (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))',gap:16,marginBottom:48}}>
            {[
              {label:'Active Users',         val:stats.activeUsers},
              {label:'Published Articles',   val:stats.publishedArticles},
              {label:'Published Resources',  val:stats.publishedResources},
              {label:'Member States',        val:stats.memberStates},
              {label:'Unread Enquiries',     val:stats.unreadEnquiries},
            ].map(s => (
              <div key={s.label} className="card card-body" style={{textAlign:'center'}}>
                <div style={{fontFamily:'var(--font-serif)',fontSize:'2.2rem',fontWeight:900,color:'var(--gold)',lineHeight:1}}>{s.val}</div>
                <div style={{fontSize:12,color:'var(--mid)',marginTop:6,letterSpacing:'0.04em'}}>{s.label}</div>
              </div>
            ))}
          </div>
        )}

        <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:32}}>
          <div>
            <h2 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:20}}>Recent News</h2>
            <div style={{display:'flex',flexDirection:'column',gap:12}}>
              {news.map(a => (
                <Link key={a.id} to={`/news/${a.slug}`} style={{textDecoration:'none'}}>
                  <div className="card card-body card-hover" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                    <div>
                      <span className="badge badge-green" style={{marginBottom:8}}>{a.category}</span>
                      <h4 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',fontSize:'1rem',lineHeight:1.4}}>{a.title}</h4>
                    </div>
                    <span style={{fontSize:11,color:'var(--mid)',flexShrink:0,marginLeft:16}}>
                      {a.published_at ? new Date(a.published_at).toLocaleDateString('en-GB',{day:'numeric',month:'short'}) : ''}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:20}}>Quick Links</h2>
            <div style={{display:'flex',flexDirection:'column',gap:10}}>
              <Link to="/resources" className="btn btn-outline" style={{justifyContent:'flex-start'}}>📚 Resources</Link>
              <Link to="/members"   className="btn btn-outline" style={{justifyContent:'flex-start'}}>🌍 Member States</Link>
              <Link to="/profile"   className="btn btn-outline" style={{justifyContent:'flex-start'}}>👤 My Profile</Link>
              {isAdmin && <Link to="/admin" className="btn btn-secondary" style={{justifyContent:'flex-start'}}>⚙️ Admin Panel</Link>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
