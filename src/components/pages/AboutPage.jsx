// src/components/pages/AboutPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage = () => (
  <div className="section container" style={{paddingTop:120}}>
    <div className="section-label">About Us</div>
    <h1 className="section-title">About the <em>Alliance</em></h1>
    <div style={{maxWidth:720,marginTop:32,color:'var(--mid)',lineHeight:1.8,fontSize:'1.05rem'}}>
      <p style={{marginBottom:20}}>
        The Southern Africa Alliance on Carbon Markets and Climate Finance (SAA) was established
        to strengthen regional coordination and technical capacity to engage with Article 6 and
        global carbon markets.
      </p>
      <p style={{marginBottom:20}}>
        Through collaboration, Southern African countries can unlock climate finance while ensuring
        environmental integrity, achieving Nationally Determined Contributions (NDCs), and advancing
        sustainable development goals. The Alliance was officially launched on 25–26 March 2026
        in Victoria Falls, Zimbabwe.
      </p>
      <p id="partners" style={{marginBottom:20}}>
        The Article 6 Connect (A6C) programme, commissioned by the German Federal Ministry for
        Economic Cooperation and Development (BMZ) and implemented by GIZ GmbH, supports the
        Alliance with its establishment and operationalisation.
      </p>
      <h2 id="governance" style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:12,marginTop:40}}>Governance</h2>
      <p style={{marginBottom:20}}>
        The Alliance is governed by a Council of member state representatives, supported by a
        Secretariat and Technical Working Groups on specific thematic areas.
      </p>
      <Link to="/our-work" className="btn btn-primary" style={{marginTop:16}}>Learn About Our Work →</Link>
    </div>
  </div>
);

export default AboutPage;
