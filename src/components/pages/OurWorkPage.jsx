// src/components/pages/OurWorkPage.jsx
import React from 'react';

const AREAS = [
  { id:'carbon-markets', icon:'💹', title:'Carbon Markets',        text:'Facilitating Southern African participation in both voluntary and compliance carbon markets through project development, registry access, and buyer-seller matchmaking.' },
  { id:'article-6',      icon:'📄', title:'Article 6',             text:'Supporting member states with bilateral agreement negotiations, corresponding adjustment procedures, and engagement with the Article 6.4 mechanism under the Paris Agreement.' },
  { id:'ndcs',           icon:'🎯', title:'NDC Achievement',       text:'Aligning carbon market activities with member state Nationally Determined Contributions to maximise climate ambition and ensure environmental integrity.' },
  { id:'capacity',       icon:'🎓', title:'Capacity Building',     text:'Delivering targeted training programmes for government officials, technical staff, and project developers across the SADC region.' },
  { id:'mrv',            icon:'📊', title:'MRV Systems',           text:'Strengthening national Measurement, Reporting and Verification systems to meet international standards required for carbon market participation.' },
];

const OurWorkPage = () => (
  <div style={{paddingTop:80}}>
    <div className="section" style={{background:'var(--forest)'}}>
      <div className="container">
        <div className="section-label" style={{color:'var(--sage)'}}>Our Work</div>
        <h1 className="section-title" style={{color:'#fff'}}>Strategic <em style={{color:'var(--gold)'}}>Focus Areas</em></h1>
        <p style={{color:'var(--mist)',maxWidth:560,marginTop:12,lineHeight:1.7}}>
          The Alliance works across five interconnected areas to build a robust carbon market ecosystem in Southern Africa.
        </p>
      </div>
    </div>
    <div className="section">
      <div className="container">
        <div style={{display:'flex',flexDirection:'column',gap:40}}>
          {AREAS.map(a => (
            <div key={a.id} id={a.id} className="card card-body reveal" style={{display:'flex',gap:28,alignItems:'flex-start'}}>
              <div style={{fontSize:'2.5rem',flexShrink:0}}>{a.icon}</div>
              <div>
                <h2 style={{fontFamily:'var(--font-serif)',color:'var(--forest)',marginBottom:10}}>{a.title}</h2>
                <p style={{color:'var(--mid)',lineHeight:1.8}}>{a.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default OurWorkPage;
