// src/components/pages/NotFoundPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div style={{minHeight:'70vh',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',padding:40}}>
    <div>
      <div style={{fontFamily:'var(--font-serif)',fontSize:'7rem',fontWeight:900,color:'var(--mist)',lineHeight:1}}>404</div>
      <h2 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',margin:'16px 0 12px'}}>Page Not Found</h2>
      <p style={{color:'var(--mid)',marginBottom:28,maxWidth:360}}>The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn btn-primary">← Back to Home</Link>
    </div>
  </div>
);

export default NotFoundPage;
