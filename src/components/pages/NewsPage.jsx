// src/components/pages/NewsPage.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const CATEGORY_LABELS = {
  announcement:'Announcement', event:'Event', policy:'Policy',
  capacity_building:'Capacity Building', publication:'Publication', general:'General',
};

const NewsPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [page,     setPage]     = useState(1);
  const [meta,     setMeta]     = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/v1/news?page=${page}&limit=9`)
      .then(r => r.json())
      .then(d => { setArticles(d.data || []); setMeta(d.meta); setLoading(false); })
      .catch(() => setLoading(false));
  }, [page]);

  return (
    <div style={{paddingTop:80}}>
      <div className="section" style={{background:'var(--forest)'}}>
        <div className="container">
          <div className="section-label" style={{color:'var(--sage)'}}>Latest Updates</div>
          <h1 className="section-title" style={{color:'#fff'}}>News &amp; <em style={{color:'var(--gold)'}}>Events</em></h1>
        </div>
      </div>

      <div className="section">
        <div className="container">
          {loading ? (
            <div style={{textAlign:'center',padding:60}}><div className="spinner spinner-lg" style={{color:'var(--forest)'}} /></div>
          ) : articles.length === 0 ? (
            <p style={{color:'var(--mid)',textAlign:'center',padding:60}}>No articles published yet.</p>
          ) : (
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))',gap:24}}>
              {articles.map(a => (
                <Link key={a.id} to={`/news/${a.slug}`} style={{textDecoration:'none'}}>
                  <div className="card card-hover reveal" style={{height:'100%'}}>
                    <div style={{height:180,background:'var(--canopy)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'3rem',position:'relative'}}>
                      🌿
                      <span className="badge badge-gold" style={{position:'absolute',top:12,left:12}}>
                        {CATEGORY_LABELS[a.category] || a.category}
                      </span>
                    </div>
                    <div className="card-body">
                      <p style={{fontSize:11,color:'var(--sage)',letterSpacing:'0.05em',textTransform:'uppercase',marginBottom:8}}>
                        {a.published_at ? new Date(a.published_at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}) : 'Draft'}
                      </p>
                      <h3 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',fontSize:'1.05rem',lineHeight:1.4,marginBottom:10}}>{a.title}</h3>
                      {a.excerpt && <p style={{fontSize:'0.875rem',color:'var(--mid)',lineHeight:1.6}}>{a.excerpt}</p>}
                      <span style={{display:'inline-block',marginTop:14,fontSize:13,fontWeight:600,color:'var(--earth)'}}>Read more →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {meta && meta.totalPages > 1 && (
            <div className="pagination">
              <button className="pagination-btn" disabled={page===1} onClick={()=>setPage(p=>p-1)}>‹</button>
              {Array.from({length:meta.totalPages},(_,i)=>i+1).map(n=>(
                <button key={n} className={`pagination-btn ${page===n?'active':''}`} onClick={()=>setPage(n)}>{n}</button>
              ))}
              <button className="pagination-btn" disabled={page===meta.totalPages} onClick={()=>setPage(p=>p+1)}>›</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
