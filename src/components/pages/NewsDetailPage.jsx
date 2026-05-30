// src/components/pages/NewsDetailPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const NewsDetailPage = () => {
  const { slug }   = useParams();
  const navigate   = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/v1/news/${slug}`)
      .then(r => { if(!r.ok) throw new Error('Not found'); return r.json(); })
      .then(d => { setArticle(d.data); setLoading(false); })
      .catch(() => { setLoading(false); navigate('/404'); });
  }, [slug]);

  if (loading) return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',minHeight:'60vh'}}>
      <div className="spinner spinner-lg" style={{color:'var(--forest)'}} />
    </div>
  );
  if (!article) return null;

  return (
    <div style={{paddingTop:100,paddingBottom:80}}>
      <div className="container" style={{maxWidth:760}}>
        <Link to="/news" style={{color:'var(--sage)',fontSize:13,textDecoration:'none',display:'inline-flex',alignItems:'center',gap:6,marginBottom:32}}>
          ← Back to News
        </Link>
        <span className="badge badge-gold" style={{marginBottom:16,display:'inline-block'}}>{article.category}</span>
        <h1 style={{fontFamily:'var(--font-serif)',fontSize:'clamp(1.8rem,4vw,2.8rem)',color:'var(--forest)',lineHeight:1.2,marginBottom:16}}>
          {article.title}
        </h1>
        <div style={{display:'flex',gap:16,alignItems:'center',marginBottom:40,fontSize:13,color:'var(--mid)'}}>
          {article.author_name && <span>By <strong>{article.author_name}</strong></span>}
          {article.published_at && <span>{new Date(article.published_at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</span>}
        </div>
        <div
          style={{fontSize:'1.05rem',lineHeight:1.85,color:'var(--ink)'}}
          dangerouslySetInnerHTML={{ __html: article.body }}
        />
      </div>
    </div>
  );
};

export default NewsDetailPage;
