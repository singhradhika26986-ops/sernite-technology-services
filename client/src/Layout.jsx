import React, {useState} from 'react';
import {Link, NavLink, Outlet, useLocation} from 'react-router-dom';
import {services} from './catalog';
import CompanyContacts from './CompanyContacts';
import {pageMetadata} from './pageMetadata';
const year = new Date().getFullYear();
export function Art({variant=0}) {
 return <div className={'art art-'+(variant%4)} aria-hidden="true"><div className="orb"><i/><i/><i/><i/><i/><i/><i/></div></div>;
}
export function Layout(){
 const [open,setOpen]=useState(false);
 const {pathname,hash}=useLocation();
 React.useEffect(()=>{
  if(hash){document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();}else{window.scrollTo(0,0);}
  const [title,description]=pageMetadata(pathname);
  document.title=title+' | Sernite';
  const meta=document.querySelector('meta[name="description"]');
  if(meta)meta.setAttribute('content',description);
 },[pathname,hash]);
 return <><a className="skip-link" href="#main-content">Skip to content</a><header className="header"><div className="wrap nav"><Link className="brand" to="/"><span className="mark">S</span>Sernite<span className="brand-dot">.</span></Link>
 <button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
 <nav onClick={()=>setOpen(false)} className={open?'links open':'links'} aria-label="Main navigation">
 {[['/about','About'],['/services','Services'],['/industries','Industries'],['/portfolio','Portfolio'],['/blog','Insights'],['/careers','Careers'],['/search','Search']].map(([to,label])=><NavLink key={to} to={to}>{label}</NavLink>)}
 <Link className="button small" to="/quote">Request a quote ↗</Link></nav></div></header>
 <main id="main-content" tabIndex="-1"><Outlet/></main>
 <footer><div className="wrap footer-grid"><div><Link className="brand" to="/"><span className="mark">S</span>Sernite.</Link><p>Technology services for growing businesses.</p><CompanyContacts compact/></div>
 <div><h3>Explore</h3>{[['/about','About us'],['/services','Services'],['/portfolio','Portfolio'],['/team','Our team']].map(([p,l])=><Link key={p} to={p}>{l}</Link>)}</div>
 <div><h3>Connect</h3>{[['/contact','Contact'],['/quote','Request a quote'],['/faq','FAQs'],['/login','Account'],['/demo/workspace/user','Demo workspace']].map(([p,l])=><Link key={p} to={p}>{l}</Link>)}</div></div><div className="wrap copyright">© {year} Sernite · Technology Services</div></footer></>;
}
export function Heading({eyebrow,title,children}){return <section className="page-head"><div className="wrap"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{children&&<p>{children}</p>}</div></section>}
export function Section({title,kicker,children,action}){return <section className="section"><div className="wrap"><div className="section-head"><div>{kicker&&<span className="eyebrow">{kicker}</span>}<h2>{title}</h2></div>{action}</div>{children}</div></section>}
export function ServiceCards(){return <div className="grid">{services.map((s,i)=><Link className="card service-card" key={s.slug} to={'/services/'+s.slug}><span className="number">{String(i+1).padStart(2,'0')}</span><h3>{s.title}</h3><p>{s.solution}</p><span className="more">Explore service ↗</span></Link>)}</div>}
export function CTA(){return <section className="section"><div className="wrap cta"><div><span className="eyebrow">Start a conversation</span><h2>Have a project in mind?</h2><p>Tell us about your goals and the challenges you want to solve.</p></div><Link className="button" to="/quote">Request a quote ↗</Link></div></section>}


