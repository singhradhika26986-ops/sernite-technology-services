import React from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {Heading,Section} from './Layout';
import {services} from './catalog';
import {industries,faqs,concepts} from './editorial';
import {useCollection} from './useCollection';

const staticResults=[
 ...services.map(s=>({type:'Service',title:s.title,description:s.solution,path:'/services/'+s.slug})),
 ...industries.map(([name,challenge,solution])=>({type:'Industry',title:name,description:challenge+' '+solution,path:'/industries#sector-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')})),
 ...faqs.map(([q,a])=>({type:'FAQ',title:q,description:a,path:'/faq'}))
];

export default function SearchPage(){
 const [params,setParams]=useSearchParams();
 const query=params.get('q')||'';
 const type=params.get('type')||'';
 const projects=useCollection('/projects');
 const articles=useCollection('/blogs');
 const careers=useCollection('/careers');
 const results=[
  ...staticResults,
  ...projects.items.map(p=>({type:'Project',title:p.title,description:p.summary||p.description,path:'/projects/'+p.slug})),
  ...concepts.filter(c=>!projects.items.some(p=>p.slug===c.slug)).map(c=>({type:'Concept',title:c.title,description:c.summary,path:'/case-studies/'+c.slug})),
  ...articles.items.map(b=>({type:'Article',title:b.title,description:b.excerpt,path:'/blog/'+b.slug})),
  ...careers.items.map(j=>({type:'Career',title:j.title,description:j.department+' · '+j.location,path:'/careers'}))
 ];
 const types=['Service','Industry','Project','Concept','Article','Career','FAQ'];
 const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 const matches=results.filter(r=>(!type||r.type===type)&&words.every(w=>(r.title+' '+r.description).toLowerCase().includes(w)));
 function update(key,value){
  const next=new URLSearchParams(params);
  if(value)next.set(key,value);else next.delete(key);
  setParams(next,{replace:true});
 }
 const loading=projects.loading||articles.loading||careers.loading;
 const unavailable=projects.error||articles.error||careers.error;
 return <><Heading eyebrow="Explore" title="Search Sernite">Find services, projects, articles and answers across the site.</Heading>
 <Section title="Search the website">
 <div className="filter-bar"><label className="search">Search terms<input type="search" value={query} onChange={e=>update('q',e.target.value)} placeholder="For example, cloud"/></label>
 <label className="search">Content type<select value={type} onChange={e=>update('type',e.target.value)}><option value="">All content</option>{types.map(t=><option key={t}>{t}</option>)}</select></label></div>
 {loading&&<p role="status">Loading published content…</p>}
 {unavailable&&<p className="notice">Some published content is currently unavailable. Service and FAQ results are still shown.</p>}
 <p aria-live="polite">{matches.length} {matches.length===1?'result':'results'}</p>
 {matches.length?<div className="grid">{matches.map(r=><Link className="card" key={r.type+r.path+r.title} to={r.path}><span className="eyebrow">{r.type}</span><h3>{r.title}</h3><p>{r.description}</p><span className="more">Open result ↗</span></Link>)}</div>:<p>No matching results. Try a different search or content type.</p>}
 </Section></>;
}
