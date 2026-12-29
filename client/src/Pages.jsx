import React, {useState} from 'react';
import ProjectVisual from './ProjectVisual';
import ServiceDiagram from './ServiceDiagram';
import ContentNotice from './ContentNotice';
import {useDirectoryFilters} from './useDirectoryFilters';
import PageTrail from './PageTrail';
import {serviceDeliverables} from './serviceDeliverables';
import {useArticle} from './useArticle';
import {useDocumentMetadata} from './useDocumentMetadata';
import {Link,useParams} from 'react-router-dom';
import {services} from './catalog';
import {detail,relatedServices,relatedProjects} from './serviceDetail';
import {industries,faqs,concepts} from './editorial';
import {Art,Heading,Section,ServiceCards,CTA} from './Layout';


import {useCollection} from './useCollection';
const sectorId=name=>'sector-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const action=(to,label)=><Link className="text-link" to={to}>{label} ↗</Link>;
function ContentVisual({src,variant=0,label='Project'}) {
 const [failed,setFailed]=useState(false);
 const base=(import.meta.env.VITE_API_URL||'http://localhost:5000/api').replace(/\/api\/?$/,'');
 const url=src?.startsWith('/uploads/')?base+src:src;
 return url&&!failed?<img className="content-visual" src={url} alt={label} loading="lazy" onError={()=>setFailed(true)}/>:<ProjectVisual variant={variant} label={label}/>;
}
function Projects({items=concepts}){return <div className="grid">{items.map((p,i)=><Link className="card project" key={p.slug} to={'/case-studies/'+p.slug}><ContentVisual src={p.coverImage} variant={i+1} label={p.title}/><div className="card-body"><span className="eyebrow">{p.category}{concepts.some(c=>c.slug===p.slug) ? " · Illustrative concept" : ""}</span><h3>{p.title}</h3><p>{p.summary||p.description}</p><div className="chips">{(p.techStack||[]).map(t=><span key={t}>{t}</span>)}</div><span className="more">View case study ↗</span></div></Link>)}</div>}
export function Home(){
 const projects=useCollection('/projects');
 const blogs=useCollection('/blogs');
 const testimonials=useCollection('/testimonials');
 return <><section className="hero"><div className="wrap hero-grid"><div><span className="eyebrow"><b className="dot"/> Technology services</span>
 <h1>Build what’s <em>next.</em></h1><p>Digital products, platforms and experiences designed around your business. From the first idea to launch, Sernite helps teams move forward.</p>
 <div className="actions"><Link className="button" to="/quote">Request a quote ↗</Link><Link className="outline" to="/services">Explore services →</Link></div>
 <div className="hero-note"><span className="dot"/> Strategy · Design · Engineering</div></div><Art/></div></section>
 <Section title="Technology services" kicker="What we do" action={action('/services','All services')}><ServiceCards/></Section>
 <Section title="Why choose Sernite?" kicker="Our approach" action={action('/about','About us')}><div className="grid">{[['01','Business first','We start with your goals and map the workflows that matter.'],['02','Collaborative delivery','Review milestones and working designs throughout the project.'],['03','Built to evolve','We plan for maintainability, handover and future changes.']].map(([n,t,d])=><article className="card" key={n}><span className="number">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></Section>
 <Section title="Technology expertise" kicker="Our toolkit"><div className="chips">{['React','Node.js','MongoDB','TypeScript','Python','Flutter','AWS','Azure','Figma'].map(t=><span key={t}>{t}</span>)}</div></Section>
 <Section title="Featured work" kicker="Portfolio" action={action('/portfolio','View portfolio')}><Projects items={projects.items.length?projects.items.slice(0,3):concepts}/></Section>
 <Section title="Industries we serve" kicker="Sectors" action={action('/industries','Explore industries')}><div className="chips">{industries.map(([n])=><Link key={n} to={'/industries#'+sectorId(n)}>{n} ↗</Link>)}</div></Section>
 <Section title="Client perspectives" kicker="Testimonials" action={action('/testimonials','View testimonials')}>{testimonials.items.length?<TestimonialCards items={testimonials.items}/>:<p>Approved client feedback will appear here when published.</p>}</Section>
 <Section title="Latest insights" kicker="Journal" action={action('/blog','Read the journal')}>{blogs.items.length?<BlogCards items={blogs.items.slice(0,3)}/>:<p>Visit the journal for published insights.</p>}</Section><CTA/></>;
}
export function About(){const {items}=useCollection('/company');const company=items[0];return <><Heading eyebrow="Company" title="About Sernite">Technology services shaped around the people and businesses using them.</Heading>
 <Section title="Our mission" kicker="Who we are"><p className="lead">{company?.overview||'Sernite helps startups, growing businesses and enterprises plan and build useful digital systems.'}</p>{company?.history&&<p>{company.history}</p>}<div className="grid">{[['Mission',company?.mission||'Turn business needs into practical digital experiences.'],['Vision',company?.vision||'Help organizations evolve through thoughtful technology.'],['Values',company?.values?.join(' · ')||'Listen carefully, communicate clearly and take ownership of delivery.']].map(([t,d])=><article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></Section>
 <Section title="How we work"><p className="lead">Discovery aligns goals and constraints. Design makes the proposed experience tangible. Engineering and review cycles turn that plan into a maintainable product.</p><div className="actions">{action('/services','Our services')}{action('/portfolio','Our portfolio')}{action('/contact','Contact us')}</div></Section><CTA/></>}
export function Services(){return <><Heading eyebrow="Capabilities" title="Our services">Explore technology solutions from initial design through delivery and support.</Heading><Section title="Find your service"><ServiceCards/></Section><CTA/></>}
export function ServiceDetail(){const {slug}=useParams();const s=services.find(x=>x.slug===slug);if(!s)return <Missing/>;
 return <><PageTrail items={[{label:'Services',to:'/services'},{label:s.title}]}/><section className="hero compact"><div className="wrap hero-grid"><div><span className="eyebrow">Service / Sernite</span><h1>{s.title}</h1><p>{s.solution}</p><Link className="button" to={'/quote?service='+encodeURIComponent(s.title)}>Request a quote ↗</Link></div><ServiceDiagram service={s}/></div></section>
 <Section title="The business challenge"><p className="lead">{s.problem}</p><p>{detail[s.slug].benefit}</p><div className="grid">{s.features.map((f,i)=><article className="card" key={f}><span className="number">0{i+1}</span><h3>{f}</h3><p>{detail[s.slug].notes[i]}</p></article>)}</div></Section>
 <Section title="Tools and delivery"><p className="lead">{detail[s.slug].output}</p><div className="chips">{s.tools.map(t=><span key={t}>{t}</span>)}</div><ol className="steps">{s.steps.map(t=><li key={t}>{t}</li>)}</ol></Section>
 <Section title="What you receive"><div className="grid">{(serviceDeliverables[slug]||[]).map(([title,description],i)=><article className="card" key={title}><span className="number">{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{description}</p></article>)}</div></Section>
 {relatedProjects[slug]&&<Section title="Related project concept"><div className="card"><h3>{concepts.find(p=>p.slug===relatedProjects[slug]).title}</h3><p>Explore an illustrative project approach for this service.</p>{action("/case-studies/"+relatedProjects[slug],"View case study")}</div></Section>}<Section title="Related services"><div className="chips">{services.filter(x=>relatedServices[slug].includes(x.slug)).map(x=><Link key={x.slug} to={'/services/'+x.slug}>{x.title} ↗</Link>)}</div></Section><CTA/></>}
export function Industries(){return <><Heading eyebrow="Sectors" title="Industries we serve">Explore how technology can support different business environments.</Heading><Section title="Sector solutions"><div className="grid">{industries.map(([name,challenge,solution,service])=><article className="card" id={sectorId(name)} key={name}><h3>{name}</h3><p>{challenge}</p><p>{solution}</p>{action('/services/'+service,'Related service')}<p>{action('/quote?service='+encodeURIComponent(name),'Enquire')}</p></article>)}</div></Section><CTA/></>}
export function Work({mode}) {
 const data=useCollection('/projects'); const {query,category,update,clear}=useDirectoryFilters();
 const source=data.error?concepts:data.items;
 const extraConcepts=concepts.filter(c=>!source.some(p=>p.slug===c.slug));
 const categories=[...new Set(source.map(p=>p.category).filter(Boolean))].sort();
 const items=source.filter(p=>(!category||p.category===category)&&[p.title,p.summary,p.category,...(p.techStack||[])].join(' ').toLowerCase().includes(query.toLowerCase()));
 const isProjects=mode==='Our projects';
 const isCases=mode==='Case studies';
 const title=isProjects?'Project directory':isCases?'Selected case studies':'Portfolio highlights';
 const description=isProjects?'Browse project scope, technology choices and related services.':isCases?'Explore the challenge, proposed approach and deliverables behind each project.':'Explore examples of the digital experiences Sernite can help plan and build.';
 return <><Heading eyebrow="Our work" title={mode}>{description}</Heading><Section title={title}>
 {data.error&&<ContentNotice message={data.error+' Showing illustrative concepts.'} retry={data.retry}/>}
 <div className="filter-bar"><label className="search">Search projects<input value={query} onChange={e=>update('q',e.target.value)} placeholder="Title or technology"/></label>
 <label className="search">Category<select value={category} onChange={e=>update('category',e.target.value)}><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label></div>
 {(query||category)&&<button type="button" className="outline" onClick={clear}>Clear filters</button>}
 {data.loading?<p role="status">Loading projects…</p>:items.length?<div className="grid">{items.map((p,i)=><Link className="card project" key={p.slug} to={(isProjects?'/projects/':'/case-studies/')+p.slug}>
 <ContentVisual src={p.coverImage} variant={i+1} label={p.title}/><div className="card-body"><span className="eyebrow">{p.category}{concepts.some(c=>c.slug===p.slug)?' · Illustrative concept':''}</span><h3>{p.title}</h3><p>{p.summary||p.description}</p><div className="chips">{(p.techStack||[]).map(t=><span key={t}>{t}</span>)}</div><span className="more">{isProjects?'View project':'View case study'} ↗</span></div></Link>)}</div>:<p>No projects match your filters.</p>}
 </Section>{extraConcepts.length>0&&<Section title="Illustrative service concepts"><p>These examples describe possible approaches and are not completed client projects.</p><Projects items={extraConcepts}/></Section>}<div className="wrap actions">{action('/portfolio','Portfolio')}{action('/case-studies','Case studies')}{action('/projects','Projects')}</div><CTA/></>;
}
export function CaseDetail({projectView=false}) {
 const {slug}=useParams(); const data=useCollection('/projects'); const record=data.items.find(x=>x.slug===slug); const concept=concepts.find(x=>x.slug===slug); const p=record?{...concept,...record}:concept;
 useDocumentMetadata(p?.title||'Project details',p?.summary||p?.description||'Explore project details from Sernite.');
 if(!p)return data.loading?<p className="wrap">Loading…</p>:<Missing/>;
 const serviceValue=p.service||concepts.find(c=>c.slug===p.slug)?.service;
 const service=services.find(s=>s.slug===serviceValue||s.title.toLowerCase()===String(serviceValue||'').toLowerCase())?.slug;
 const illustrative=concepts.some(c=>c.slug===p.slug);
 return <><PageTrail items={[{label:projectView?'Projects':'Case studies',to:projectView?'/projects':'/case-studies'},{label:p.title}]}/><Heading eyebrow={projectView?'Project details':'Case study'} title={p.title}>{p.summary}</Heading>
 <Section title={illustrative?'Illustrative concept':'Project overview'}><div className="detail-visual"><ContentVisual src={p.coverImage} label={p.title}/></div>
 {p.client&&<p><strong>Client:</strong> {p.client}</p>}
 <div className="prose"><p className="lead">{p.description}</p>
 {p.challenge&&<><h3>Business challenge</h3><p>{p.challenge}</p></>}
 {p.approach&&<><h3>Implementation approach</h3><p>{p.approach}</p></>}
 {!!p.deliverables?.length&&<><h3>Deliverables</h3><ul>{p.deliverables.map(d=><li key={d}>{d}</li>)}</ul></>}
 {p.outcomes&&<><h3>Outcomes</h3><p>{p.outcomes}</p></>}
 <h3>Technology stack</h3><div className="chips">{(p.techStack||[]).map(t=><span key={t}>{t}</span>)}</div>
 <div className="actions">{service&&action('/services/'+service,'Related service')}{action((projectView?'/case-studies/':'/projects/')+p.slug,projectView?'Read case study':'View project')}{action('/quote?service='+encodeURIComponent(p.title),'Discuss a similar project')}</div>
 </div></Section><CTA/></>;
}
export function BlogCards({items}){return <div className="grid">{items.map((b,i)=><Link key={b.slug} className="card project" to={'/blog/'+b.slug}><ContentVisual src={b.coverImage} variant={i+2} label={b.title}/><div className="card-body"><span className="eyebrow">{b.tags?.[0]||'Insights'}</span><h3>{b.title}</h3><p>{b.excerpt}</p><p className="byline">{[b.authorName,b.publishedAt?new Date(b.publishedAt).toLocaleDateString():null].filter(Boolean).join(' · ')}</p><span className="more">Read article ↗</span></div></Link>)}</div>}
export function Blog(){const data=useCollection('/blogs');const {query:q,topic,update,clear}=useDirectoryFilters();
 const topics=[...new Set(data.items.flatMap(b=>b.tags||[]))].sort();
 const items=data.items.filter(b=>(!topic||(b.tags||[]).includes(topic))&&[b.title,b.excerpt,...(b.tags||[])].join(' ').toLowerCase().includes(q.toLowerCase()));
 return <><Heading eyebrow="Journal" title="Insights & updates">Ideas on building and operating digital products.</Heading><Section title="Articles"><div className="filter-bar"><label className="search">Search articles<input value={q} onChange={e=>update('q',e.target.value)} placeholder="Search by title or topic"/></label>
 <label className="search">Topic<select value={topic} onChange={e=>update('topic',e.target.value)}><option value="">All topics</option>{topics.map(t=><option key={t}>{t}</option>)}</select></label></div>
 {(q||topic)&&<button type="button" className="outline" onClick={clear}>Clear filters</button>}
 {data.loading?<p role="status">Loading…</p>:data.error?<ContentNotice message={data.error} retry={data.retry}/>:items.length?<BlogCards items={items}/>:<p>No matching articles yet.</p>}</Section><CTA/></>}
export function BlogDetail(){
 const {slug}=useParams(); const selected=useArticle(slug); const list=useCollection('/blogs'); const b=selected.article;
 useDocumentMetadata(b?.title||'Article',b?.excerpt||'Read insights from Sernite.');
 if(selected.loading)return <p className="wrap">Loading article…</p>;
 if(!b)return <div className="wrap section"><h1>Article unavailable</h1><p>{selected.error}</p>{action('/blog','Back to insights')}</div>;
 const related=list.items.filter(x=>x.slug!==slug).sort((a,c)=>Number((c.tags||[]).some(t=>(b.tags||[]).includes(t)))-Number((a.tags||[]).some(t=>(b.tags||[]).includes(t)))).slice(0,3);
 return <><PageTrail items={[{label:'Insights',to:'/blog'},{label:b.title}]}/><Heading eyebrow={b.tags?.[0]||'Insights'} title={b.title}>{b.excerpt}</Heading><Section title="Article"><div className="prose"><p className="byline">{[b.authorName,b.publishedAt?new Date(b.publishedAt).toLocaleDateString():null].filter(Boolean).join(' · ')}</p>
 {b.coverImage&&<ContentVisual src={b.coverImage} label={b.title}/>}
 {String(b.content||'').split(/\n+/).map((p,i)=><p key={i}>{p}</p>)}{action('/blog','Back to insights')}</div></Section>
 {!!related.length&&<Section title="Related articles"><BlogCards items={related}/></Section>}</>;
}
export function TestimonialCards({items}){return <div className="grid">{items.map(t=><article className="card" key={t._id}><p className="quote">“{t.quote}”</p>{t.photograph&&<ContentVisual src={t.photograph} label={t.authorName}/>}<h3>{t.authorName}</h3><p>{[t.role,t.company].filter(Boolean).join(' · ')}</p></article>)}</div>}
export function Testimonials(){const data=useCollection('/testimonials');return <><Heading eyebrow="Client feedback" title="Testimonials">Perspectives shared by clients and approved for publication.</Heading><Section title="Client perspectives">{data.loading?<p>Loading…</p>:data.error?<ContentNotice message={data.error} retry={data.retry}/>:data.items.length?<TestimonialCards items={data.items}/>:<p>No approved testimonials have been published yet.</p>}</Section><CTA/></>}
export function Team(){const data=useCollection('/team');return <><Heading eyebrow="Company" title="Our team">Meet the people and disciplines behind Sernite’s collaborative delivery approach.</Heading>
 <Section title="Team profiles">{data.loading?<p>Loading profiles…</p>:data.items.length?<div className="grid">{data.items.map((m,i)=><article className="card project" key={m._id}><ContentVisual src={m.photograph} variant={i} label={m.name}/><div className="card-body"><span className="eyebrow">{m.role}</span><h3>{m.name}</h3><p>{m.introduction}</p><div className="chips">{(m.expertise||[]).map(x=><span key={x}>{x}</span>)}</div></div></article>)}</div>:<p>{data.error?'Team profiles are temporarily unavailable.':'Individual profiles will appear when approved for publication.'}</p>}</Section>
 <Section title="How we collaborate"><div className="grid">{[['Product & strategy','Discovery, planning and delivery coordination.'],['Design','Research, interaction design and visual systems.'],['Engineering','Web, mobile, cloud and business applications.']].map(([t,d])=><article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></Section><CTA/></>}
export function FAQ(){
 const [query,setQuery]=useState('');
 const items=faqs.filter(([q,a])=>(q+' '+a).toLowerCase().includes(query.trim().toLowerCase()));
 return <><Heading eyebrow="Help" title="Frequently asked questions">Answers about working with Sernite.</Heading>
 <Section title="Project and service questions"><label className="search">Find an answer<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search questions"/></label>
 <div className="prose">{items.length?items.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>):<p>No questions match your search. {action('/contact','Contact us')}</p>}</div>
 <div className="actions">{action('/contact','Ask a question')}{action('/quote','Request a quote')}</div></Section><CTA/></>;
}
export function Missing(){return <div className="wrap section"><h1>Page not found</h1>{action('/','Return home')}</div>}




