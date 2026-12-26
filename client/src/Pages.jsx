import React, {useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {services} from './catalog';
import {detail} from './serviceDetail';
import {industries,faqs,concepts} from './editorial';
import {Art,Heading,Section,ServiceCards,CTA} from './Layout';


import {useCollection} from './useCollection';
const action=(to,label)=><Link className="text-link" to={to}>{label} ↗</Link>;
function Projects({items=concepts}){return <div className="grid">{items.map((p,i)=><Link className="card project" key={p.slug} to={'/case-studies/'+p.slug}><Art variant={i+1}/><div className="card-body"><span className="eyebrow">{p.category}{concepts.some(c=>c.slug===p.slug) ? " · Illustrative concept" : ""}</span><h3>{p.title}</h3><p>{p.summary||p.description}</p><div className="chips">{(p.techStack||[]).map(t=><span key={t}>{t}</span>)}</div><span className="more">View case study ↗</span></div></Link>)}</div>}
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
 <Section title="Industries we serve" kicker="Sectors" action={action('/industries','Explore industries')}><div className="chips">{industries.map(([n])=><span key={n}>{n}</span>)}</div></Section>
 <Section title="Client perspectives" kicker="Testimonials" action={action('/testimonials','View testimonials')}>{testimonials.items.length?<TestimonialCards items={testimonials.items}/>:<p>Approved client feedback will appear here when published.</p>}</Section>
 <Section title="Latest insights" kicker="Journal" action={action('/blog','Read the journal')}>{blogs.items.length?<BlogCards items={blogs.items.slice(0,3)}/>:<p>Visit the journal for published insights.</p>}</Section><CTA/></>;
}
export function About(){return <><Heading eyebrow="Company" title="About Sernite">Technology services shaped around the people and businesses using them.</Heading>
 <Section title="Our mission" kicker="Who we are"><p className="lead">Sernite helps startups, growing businesses and enterprises plan and build useful digital systems.</p><div className="grid">{[['Mission','Turn business needs into practical digital experiences.'],['Vision','Help organizations evolve through thoughtful technology.'],['Values','Listen carefully, communicate clearly and take ownership of delivery.']].map(([t,d])=><article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></Section>
 <Section title="How we work"><p className="lead">Discovery aligns goals and constraints. Design makes the proposed experience tangible. Engineering and review cycles turn that plan into a maintainable product.</p><div className="actions">{action('/services','Our services')}{action('/portfolio','Our portfolio')}{action('/contact','Contact us')}</div></Section><CTA/></>}
export function Services(){return <><Heading eyebrow="Capabilities" title="Our services">Explore technology solutions from initial design through delivery and support.</Heading><Section title="Find your service"><ServiceCards/></Section><CTA/></>}
export function ServiceDetail(){const {slug}=useParams();const s=services.find(x=>x.slug===slug);if(!s)return <Missing/>;
 return <><section className="hero compact"><div className="wrap hero-grid"><div><span className="eyebrow">Service / Sernite</span><h1>{s.title}</h1><p>{s.solution}</p><Link className="button" to={'/quote?service='+encodeURIComponent(s.title)}>Request a quote ↗</Link></div><Art variant={services.indexOf(s)}/></div></section>
 <Section title="The business challenge"><p className="lead">{s.problem}</p><p>{detail[s.slug].benefit}</p><div className="grid">{s.features.map((f,i)=><article className="card" key={f}><span className="number">0{i+1}</span><h3>{f}</h3><p>{detail[s.slug].notes[i]}</p></article>)}</div></Section>
 <Section title="Tools and delivery"><p className="lead">{detail[s.slug].output}</p><div className="chips">{s.tools.map(t=><span key={t}>{t}</span>)}</div><ol className="steps">{s.steps.map(t=><li key={t}>{t}</li>)}</ol></Section>
 <Section title="Related services"><div className="chips">{services.filter(x=>x.slug!==slug).slice(0,4).map(x=><Link key={x.slug} to={'/services/'+x.slug}>{x.title} ↗</Link>)}</div></Section><CTA/></>}
export function Industries(){return <><Heading eyebrow="Sectors" title="Industries we serve">Explore how technology can support different business environments.</Heading><Section title="Sector solutions"><div className="grid">{industries.map(([name,challenge,solution,service])=><article className="card" key={name}><h3>{name}</h3><p>{challenge}</p><p>{solution}</p>{action('/services/'+service,'Related service')}<p>{action('/quote?service='+encodeURIComponent(name),'Enquire')}</p></article>)}</div></Section><CTA/></>}
export function Work({mode}){const data=useCollection('/projects');const items=data.items.length?data.items:concepts;
 return <><Heading eyebrow="Our work" title={mode}>Explore project approaches, technologies and delivery considerations.</Heading><Section title={data.items.length?'Published projects':'Illustrative project concepts'}>{data.error&&<p className="notice">{data.error} Showing reference concepts.</p>}<Projects items={items}/></Section>
 <div className="wrap actions">{action('/portfolio','Portfolio')}{action('/case-studies','Case studies')}{action('/projects','Projects')}</div><CTA/></>}
export function CaseDetail(){const {slug}=useParams();const data=useCollection('/projects');const p=data.items.find(x=>x.slug===slug)||concepts.find(x=>x.slug===slug);if(!p)return data.loading?<p className="wrap">Loading…</p>:<Missing/>;
 return <><Heading eyebrow="Case study" title={p.title}>{p.summary}</Heading><Section title="Solution overview"><p className="lead">{p.description}</p><div className="chips">{(p.techStack||[]).map(t=><span key={t}>{t}</span>)}</div>{p.service&&action('/services/'+p.service,'Related service')}</Section><CTA/></>}
export function BlogCards({items}){return <div className="grid">{items.map((b,i)=><Link key={b.slug} className="card project" to={'/blog/'+b.slug}><Art variant={i+2}/><div className="card-body"><span className="eyebrow">{b.category||b.tags?.[0]||'Insights'}</span><h3>{b.title}</h3><p>{b.excerpt}</p><span className="more">Read article ↗</span></div></Link>)}</div>}
export function Blog(){const data=useCollection('/blogs');const [q,setQ]=useState('');const items=data.items.filter(b=>(b.title+' '+(b.tags||[]).join(' ')).toLowerCase().includes(q.toLowerCase()));
 return <><Heading eyebrow="Journal" title="Insights & updates">Ideas on building and operating digital products.</Heading><Section title="Articles"><label className="search">Search articles<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by title or topic"/></label>{data.loading?<p>Loading…</p>:data.error?<p className="notice">{data.error}</p>:items.length?<BlogCards items={items}/>:<p>No matching articles yet.</p>}</Section><CTA/></>}
export function BlogDetail(){const {slug}=useParams();const data=useCollection('/blogs');const b=data.items.find(x=>x.slug===slug);if(!b)return data.loading?<p className="wrap">Loading…</p>:<Missing/>;
 return <><Heading eyebrow={b.tags?.[0]||'Insights'} title={b.title}>{b.excerpt}</Heading><Section title="Article"><div className="prose"><p>{b.publishedAt?new Date(b.publishedAt).toLocaleDateString():''}</p>{String(b.content).split(/\n+/).map((p,i)=><p key={i}>{p}</p>)}{action('/blog','Back to insights')}</div></Section></>}
export function TestimonialCards({items}){return <div className="grid">{items.map(t=><article className="card" key={t._id}><p className="quote">“{t.quote}”</p><h3>{t.authorName}</h3><p>{[t.role,t.company].filter(Boolean).join(' · ')}</p></article>)}</div>}
export function Testimonials(){const data=useCollection('/testimonials');return <><Heading eyebrow="Client feedback" title="Testimonials">Perspectives shared by clients and approved for publication.</Heading><Section title="Client perspectives">{data.loading?<p>Loading…</p>:data.error?<p className="notice">{data.error}</p>:data.items.length?<TestimonialCards items={data.items}/>:<p>No approved testimonials have been published yet.</p>}</Section><CTA/></>}
export function Team(){return <><Heading eyebrow="Company" title="Our team">Meet the disciplines behind Sernite’s collaborative delivery approach.</Heading><Section title="Our areas of expertise"><div className="grid">{[['Product & strategy','Discovery, planning and delivery coordination.'],['Design','Research, interaction design and visual systems.'],['Engineering','Web, mobile, cloud and business applications.']].map(([t,d])=><article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div><p>Individual profiles will be added when approved by the team.</p></Section><CTA/></>}
export function FAQ(){return <><Heading eyebrow="Help" title="Frequently asked questions">Answers about working with Sernite.</Heading><Section title="Project and service questions"><div className="prose">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></Section><CTA/></>}
export function Missing(){return <div className="wrap section"><h1>Page not found</h1>{action('/','Return home')}</div>}



