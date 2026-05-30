// src/components/pages/UnauthorizedPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const UnauthorizedPage = () => (
  <div style={{minHeight:'70vh',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',padding:40}}>
    <div>
      <div style={{fontSize:'4rem',marginBottom:16}}>🔒</div>
      <h2 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',margin:'0 0 12px'}}>Access Denied</h2>
      <p style={{color:'var(--mid)',marginBottom:28,maxWidth:360}}>You don't have permission to view this page. Please contact an administrator if you believe this is an error.</p>
      <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
        <Link to="/"          className="btn btn-outline">← Home</Link>
        <Link to="/dashboard" className="btn btn-primary">Dashboard</Link>
      </div>
    </div>
  </div>
);

export default UnauthorizedPage;
