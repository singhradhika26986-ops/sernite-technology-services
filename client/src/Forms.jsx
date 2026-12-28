import React,{useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {Heading,Section,CTA} from './Layout';
import {services} from './catalog';
import {submit} from './businessApi';
import {useCollection} from './useCollection';
import CompanyContacts from './CompanyContacts';

const hints={email:'Use an email address where the team can reach you.',details:'Include the goals, key features and any known constraints.',resumeUrl:'Enter a link to your resume.',message:'Describe what you need help with.'};
function Form({fields,endpoint,initial={},button='Submit',success='Your submission has been received.'}){
 const [status,setStatus]=useState({type:'',text:''});
 async function send(e){e.preventDefault();const form=e.currentTarget;const values=Object.fromEntries(new FormData(form));setStatus({type:'loading',text:'Submitting…'});
 try{await submit(endpoint,values);setStatus({type:'success',text:success});form.reset()}catch(err){setStatus({type:'error',text:err.message})}}
 return <form className="form" onSubmit={send}>{fields.map(f=>{const [name,label,type='text',required=true,options]=f;return type==='hidden'?<input key={name} type='hidden' name={name} value={initial[name]||''} readOnly/>:<label key={name}>{label}{hints[name]&&<small className="field-hint">{hints[name]}</small>}
 {type==='textarea'?<textarea name={name} required={required} rows="6" maxLength={5000} defaultValue={initial[name]||''}/>:type==='select'?<select name={name} required={required} defaultValue={initial[name]||''}><option value="">Select an option</option>{options.map(v=><option key={v}>{v}</option>)}</select>:<input name={name} type={type} required={required} maxLength={250} defaultValue={initial[name]||''}/>}</label>})}
 <button className="button" disabled={status.type==='loading'}>{status.type==='loading'?'Submitting…':button} ↗</button>
 {status.text&&<p role="status" className={'notice '+status.type}>{status.text}</p>}</form>
}
export function Contact(){return <><Heading eyebrow="Get in touch" title="Contact us">Tell us what you are working on and our team can review your message.</Heading><Section title="Send a message"><div className="split"><Form endpoint="/contacts" button="Send message" fields={ [['name','Your name'],['email','Email address','email'],['phone','Phone number','tel',false],['subject','Subject'],['message','Your message','textarea']] }/><aside className="card"><h3>Company contact</h3><CompanyContacts/><h3>Project enquiries</h3><p>For a structured project brief, share your requirements through the quote form.</p><Link className="text-link" to="/quote">Request a quote ↗</Link></aside></div></Section></>}
export function Quote(){const [params]=useSearchParams();return <><Heading eyebrow="Project enquiry" title="Request a quote">Share your project goals and constraints so we can review the scope.</Heading><Section title="Your project brief"><div className="split"><Form endpoint="/inquiries" button="Send quote request" success="Your request has been received. The team can review your project details and contact you using the email provided." initial={{service:services.some(s=>s.title===params.get('service'))?params.get('service'):params.get('service')?'Other':'',details:params.get('service')&&!services.some(s=>s.title===params.get('service'))?'I would like to discuss '+params.get('service')+'.':''}} fields={ [['name','Your name'],['email','Email address','email'],['company','Company','text',false],['service','Service of interest','select',true,[...services.map(s=>s.title),'Other']],['budget','Estimated budget','text',false],['timeline','Desired timeline','text',false],['details','Project requirements','textarea']] }/><aside className="card"><h3>What happens next</h3><p>The team can review the request and use your email to discuss the scope.</p><h3>What to include</h3><p>Describe the business problem, intended users, key features and any existing systems. Avoid including confidential credentials.</p></aside></div></Section></>}
export function Careers(){
 const data=useCollection('/careers'); const [job,setJob]=useState(null);
 const [query,setQuery]=useState(''); const [department,setDepartment]=useState('');
 const departments=[...new Set(data.items.map(j=>j.department).filter(Boolean))].sort();
 const jobs=data.items.filter(j=>(!department||j.department===department)&&[j.title,j.location,j.department,j.employmentType].join(' ').toLowerCase().includes(query.toLowerCase()));
 return <><Heading eyebrow="Careers" title="Work with Sernite">Explore open roles and the skills behind our technology work.</Heading>
 <Section title="Open opportunities"><div className="filter-bar"><label className="search">Search roles<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Role or location"/></label>
 <label className="search">Department<select value={department} onChange={e=>setDepartment(e.target.value)}><option value="">All departments</option>{departments.map(d=><option key={d}>{d}</option>)}</select></label></div>
 {data.loading?<p>Loading roles…</p>:data.error?<p className="notice">{data.error}</p>:jobs.length?<div className="grid">{jobs.map(j=><article className="card" key={j._id}><span className="eyebrow">{j.department}</span><h3>{j.title}</h3><p>{j.location} · {j.employmentType}</p><p>{j.description}</p><ul>{(j.requirements||[]).map(r=><li key={r}>{r}</li>)}</ul><button className="outline" onClick={()=>setJob(j)}>Apply for role</button></article>)}</div>:<p>{data.items.length?'No roles match your filters.':'No roles are currently published. Please check back later.'}</p>}
 {job&&<div className="application"><h3>Apply for {job.title}</h3><p>Share your contact details and a link to your resume.</p>
 <Form key={job._id} endpoint="/applications" button="Submit application" success="Your application has been received for review." initial={{jobId:job._id}} fields={ [['jobId','Job reference','hidden'],['name','Your name'],['email','Email address','email'],['resumeUrl','Resume link','url'],['message','Introduction','textarea',false]] }/>
 <button className="outline" onClick={()=>setJob(null)}>Close application</button></div>}</Section><CTA/></>;
}
export function AccountPage({title}){return <><Heading eyebrow="Account workspace" title={title}>Account and administrative features require an authenticated application session.</Heading><Section title="Feature status"><div className="card"><p>This workspace is not connected to the account workflow yet. No account action has been performed.</p><div className="actions"><Link className="text-link" to="/contact">Contact the team ↗</Link><Link className="text-link" to="/">Return home →</Link></div></div></Section></>}


