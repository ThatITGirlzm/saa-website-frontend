// src/components/pages/ContactPage.jsx
import React, { useState } from 'react';

const ContactPage = () => {
  const [form, setForm]       = useState({ name:'', email:'', organisation:'', subject:'', message:'' });
  const [loading, setLoading] = useState(false);
  const [result,  setResult]  = useState(null);

  const handleChange = e => setForm(f => ({...f, [e.target.name]: e.target.value}));

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true); setResult(null);
    try {
      const res  = await fetch('/api/v1/public/contact', {
        method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult({ ok: res.ok, message: data.message });
      if (res.ok) setForm({ name:'', email:'', organisation:'', subject:'', message:'' });
    } catch { setResult({ ok:false, message:'Submission failed. Please try again.' }); }
    finally { setLoading(false); }
  };

  return (
    <div style={{paddingTop:80}}>
      <div className="section" style={{background:'var(--forest)'}}>
        <div className="container">
          <div className="section-label" style={{color:'var(--sage)'}}>Get in Touch</div>
          <h1 className="section-title" style={{color:'#fff'}}>Contact <em style={{color:'var(--gold)'}}>Us</em></h1>
        </div>
      </div>
      <div className="section">
        <div className="container" style={{maxWidth:640}}>
          {result && <div className={`alert alert-${result.ok?'success':'error'}`}>{result.message}</div>}
          <form onSubmit={handleSubmit}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0 16px'}}>
              <div className="form-group">
                <label className="form-label">Full Name <span className="required">*</span></label>
                <input className="form-control" name="name" required value={form.name} onChange={handleChange} placeholder="Your full name" />
              </div>
              <div className="form-group">
                <label className="form-label">Email <span className="required">*</span></label>
                <input className="form-control" type="email" name="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Organisation</label>
              <input className="form-control" name="organisation" value={form.organisation} onChange={handleChange} placeholder="Ministry / Agency / Organisation" />
            </div>
            <div className="form-group">
              <label className="form-label">Subject <span className="required">*</span></label>
              <input className="form-control" name="subject" required value={form.subject} onChange={handleChange} placeholder="What is your enquiry about?" />
            </div>
            <div className="form-group">
              <label className="form-label">Message <span className="required">*</span></label>
              <textarea className="form-control" name="message" required rows={6} value={form.message} onChange={handleChange} placeholder="Your message..." style={{resize:'vertical'}} />
            </div>
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
              {loading ? <><span className="spinner" /> Sending…</> : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
