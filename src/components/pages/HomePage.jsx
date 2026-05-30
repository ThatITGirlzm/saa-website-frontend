// src/components/pages/HomePage.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io  = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
};

const PILLARS = [
  { num:'01', icon:'📋', title:'Policy & Regulation',      text:'Supporting member states in developing enabling frameworks for Article 6 participation — authorisation, corresponding adjustments, and national carbon market regulations.' },
  { num:'02', icon:'🔬', title:'Technical Capacity',        text:'Training government officials and institutions on MRV, carbon accounting, project design, and Article 6.2 / 6.4 operational requirements.' },
  { num:'03', icon:'💹', title:'Market Development',        text:'Connecting Southern African project developers with international buyers, fostering a pipeline of high-integrity, NDC-aligned carbon projects.' },
  { num:'04', icon:'🤝', title:'Regional Coordination',     text:'Harmonising approaches across SADC member states and presenting a unified voice in international climate negotiations.' },
  { num:'05', icon:'🌱', title:'Environmental Integrity',   text:'Ensuring carbon market activities uphold the highest standards — avoiding double counting and delivering real emissions reductions.' },
  { num:'06', icon:'📡', title:'Knowledge & Information',   text:'Serving as the central hub for climate finance and carbon market intelligence through reports, databases, and events.' },
];

const MEMBERS = [
  { flag:'🇦🇴', name:'Angola' },    { flag:'🇧🇼', name:'Botswana' },
  { flag:'🇸🇿', name:'Eswatini' },  { flag:'🇱🇸', name:'Lesotho' },
  { flag:'🇲🇼', name:'Malawi' },    { flag:'🇲🇿', name:'Mozambique' },
  { flag:'🇳🇦', name:'Namibia' },   { flag:'🇿🇦', name:'South Africa' },
  { flag:'🇹🇿', name:'Tanzania' },  { flag:'🇿🇲', name:'Zambia' },
  { flag:'🇿🇼', name:'Zimbabwe' },
];

const HomePage = () => {
  useReveal();
  const [email, setEmail] = useState('');
  const [subMsg, setSubMsg] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/public/newsletter', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setSubMsg(data.message);
      setEmail('');
    } catch { setSubMsg('Subscription failed. Please try again.'); }
  };

  return (
    <div className="home">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__rings">
          <div className="ring" /><div className="ring" /><div className="ring" />
        </div>
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__dot" />
            <span>Launched Victoria Falls · March 2026</span>
          </div>
          <h1 className="hero__heading">
            Financing a <em>Greener</em><br />Southern Africa
          </h1>
          <p className="hero__sub">
            The Southern Africa Alliance on Carbon Markets and Climate Finance strengthens
            regional coordination and technical capacity to engage with Article 6 and global
            carbon markets — unlocking climate finance for sustainable development.
          </p>
          <div className="hero__btns">
            <Link to="/about"   className="btn btn-primary btn-lg">Explore Our Mission</Link>
            <Link to="/members" className="btn btn-lg" style={{background:'rgba(255,255,255,0.1)',color:'#fff',border:'1px solid rgba(255,255,255,0.3)'}}>View Member States</Link>
          </div>
          <div className="hero__stats">
            <div className="hero__stat"><span className="hero__stat-num">11</span><span className="hero__stat-label">Member States</span></div>
            <div className="hero__stat"><span className="hero__stat-num">Art.6</span><span className="hero__stat-label">Paris Alignment</span></div>
            <div className="hero__stat"><span className="hero__stat-num">GIZ</span><span className="hero__stat-label">Implementing Partner</span></div>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="ticker">
        <div className="ticker__track">
          {['Article 6 Carbon Markets','Climate Finance Mobilisation','NDC Achievement','Environmental Integrity','Regional Coordination','Sustainable Development','Southern Africa Alliance','GIZ · BMZ · A6C Programme',
            'Article 6 Carbon Markets','Climate Finance Mobilisation','NDC Achievement','Environmental Integrity','Regional Coordination','Sustainable Development','Southern Africa Alliance','GIZ · BMZ · A6C Programme']
            .map((t, i) => <span key={i} className="ticker__item"><span className="ticker__dot">◆</span>{t}</span>)}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section className="home-about section">
        <div className="container">
          <div className="section-label">Who We Are</div>
          <div className="section-title">Built for <em>Regional Impact</em></div>
          <div className="home-about__grid reveal">
            <div className="home-about__text">
              <p style={{fontSize:'1.1rem',fontWeight:500,color:'var(--ink)',marginBottom:16,lineHeight:1.7}}>
                The Southern Africa Alliance on Carbon Markets and Climate Finance (SAA) was established
                to strengthen regional coordination and technical capacity to engage with Article 6 and global carbon markets.
              </p>
              <p style={{color:'var(--mid)',lineHeight:1.8,marginBottom:16}}>
                Through collaboration, Southern African countries can unlock climate finance while ensuring
                environmental integrity, achieving Nationally Determined Contributions (NDCs), and advancing
                sustainable development goals across the region.
              </p>
              <p style={{color:'var(--mid)',lineHeight:1.8,marginBottom:24}}>
                Officially launched on 25–26 March 2026 in Victoria Falls, Zimbabwe, the Alliance is supported
                by the Article 6 Connect (A6C) programme — commissioned by BMZ and implemented by GIZ GmbH.
              </p>
              <Link to="/about" className="btn btn-primary">Our Strategic Pillars →</Link>
            </div>
            <div className="home-about__card">
              <div style={{fontSize:'2.5rem',marginBottom:20}}>🌍</div>
              <h3>The Article 6 Connect Programme</h3>
              <p>A6C supports the Alliance's establishment and operationalisation, enabling Southern African
              nations to participate meaningfully in the global carbon market ecosystem.</p>
              <span className="badge badge-gold" style={{marginTop:20}}>BMZ · GIZ Initiative</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section className="home-pillars section" style={{background:'var(--cream)'}}>
        <div className="container">
          <div className="section-label">Strategic Focus Areas</div>
          <div className="section-title">What We <em>Do</em></div>
          <div className="home-pillars__grid">
            {PILLARS.map((p, i) => (
              <div key={p.num} className="home-pillar reveal" style={{transitionDelay:`${i*0.08}s`}}>
                <div className="home-pillar__num">{p.num}</div>
                <div className="home-pillar__icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEMBERS ── */}
      <section className="home-members section" style={{background:'var(--forest)'}}>
        <div className="container">
          <div className="section-label" style={{color:'var(--sage)'}}>Alliance Membership</div>
          <div className="section-title" style={{color:'#fff'}}>Our <em style={{color:'var(--gold)'}}>Member States</em></div>
          <p style={{color:'var(--mist)',marginTop:12,marginBottom:48,maxWidth:520,lineHeight:1.7}}>
            The Alliance brings together nations across the SADC region, united by a shared commitment
            to harnessing carbon markets for sustainable development.
          </p>
          <div className="home-members__flags reveal">
            {MEMBERS.map(m => (
              <div key={m.name} className="home-members__pill">
                <span>{m.flag}</span>{m.name}
              </div>
            ))}
          </div>
          <div style={{marginTop:40}}>
            <Link to="/members" className="btn btn-primary">View All Members →</Link>
          </div>
        </div>
      </section>

      {/* ── CTA / NEWSLETTER ── */}
      <section className="home-cta section" style={{background:'var(--canopy)'}}>
        <div className="container" style={{textAlign:'center'}}>
          <div className="section-label" style={{color:'var(--gold)'}}>Stay Connected</div>
          <h2 style={{fontFamily:'var(--font-serif)',fontSize:'clamp(2rem,4vw,3rem)',color:'#fff',margin:'12px 0 16px'}}>
            Join the <em style={{color:'var(--gold)'}}>Alliance</em>
          </h2>
          <p style={{color:'var(--mist)',maxWidth:480,margin:'0 auto 36px',lineHeight:1.7}}>
            Subscribe to receive the latest updates, publications, and event invitations.
          </p>
          {subMsg ? (
            <div className="alert alert-success" style={{maxWidth:440,margin:'0 auto'}}>{subMsg}</div>
          ) : (
            <form onSubmit={handleSubscribe} style={{display:'flex',gap:10,maxWidth:440,margin:'0 auto',flexWrap:'wrap',justifyContent:'center'}}>
              <input
                type="email" required placeholder="Your email address"
                value={email} onChange={e => setEmail(e.target.value)}
                style={{flex:1,minWidth:200,padding:'13px 18px',background:'rgba(255,255,255,0.1)',
                  border:'1px solid rgba(255,255,255,0.2)',borderRadius:'var(--radius-sm)',
                  color:'#fff',fontSize:14,fontFamily:'var(--font-sans)',outline:'none'}}
              />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};

export default HomePage;
