import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import {Heading,Section} from './Layout';

const statuses={quote:['pending','contacted','quoted','closed'],contact:['new','in-review','resolved']};
const label=s=>s?s.replace(/-/g,' ').replace(/^\w/,c=>c.toUpperCase()):'Unknown';
const date=s=>s?new Date(s).toLocaleString():'Date unavailable';

export function InquiryWorkspace({records=null,onStatusChange,initialStatus="all"}){
 const [query,setQuery]=useState('');const [kind,setKind]=useState('all');
 const [status,setStatus]=useState(initialStatus);const [selected,setSelected]=useState('');
 const [busy,setBusy]=useState(false);const [notice,setNotice]=useState('');
 const rows=records||[];
 const filtered=rows.filter(r=>(kind==='all'||r.kind===kind)&&(status==='all'||r.status===status)&&[r.name,r.email,r.subject,r.service,r.company].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 const item=rows.find(r=>r._id===selected);
 const options=[...new Set([...rows.filter(r=>kind==='all'||r.kind===kind).map(r=>r.status).filter(Boolean), ...(status==='all'?[]:[status])])];
 async function change(value){
  if(!item||!onStatusChange)return;
  setBusy(true);setNotice('');
  try{await onStatusChange(item._id,value,item.kind);setNotice('Status updated.')}
  catch{setNotice('Status could not be updated. Please try again.')}
  finally{setBusy(false)}
 }
 if(records===null)return <div className="card"><h3>Inquiry records unavailable</h3><p>The inquiry workspace is ready to display records when the account workflow supplies them.</p></div>;
 return <><div className="filter-bar">
 <label className="search">Search inquiries<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name, email or service"/></label>
 <label className="search">Request type<select aria-label="Request type" value={kind} onChange={e=>{setKind(e.target.value);setStatus('all')}}><option value="all">All requests</option><option value="quote">Quotes</option><option value="contact">Contacts</option></select></label>
 <label className="search">Status<select aria-label="Filter by status" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All statuses</option>{options.map(s=><option key={s} value={s}>{label(s)}</option>)}</select></label></div>
 <p aria-live="polite">{filtered.length} requests</p>
 <div className="split"><div className="record-list">{filtered.length?filtered.map(r=><button type="button" className={'record-row '+(selected===r._id?'selected':'')} key={r._id} onClick={()=>{setSelected(r._id);setNotice('')}}>
 <strong>{r.subject||r.service||'Inquiry'}</strong><span>{r.name} · {label(r.status)}</span><small>{date(r.createdAt)}</small></button>):<p>No matching requests.</p>}</div>
 {item?<article className="card"><span className="eyebrow">{label(item.kind)}</span><h3>{item.subject||item.service||'Inquiry'}</h3>
 <p>{item.name} · {item.email}</p>{item.company&&<p>{item.company}</p>}{item.phone&&<p>{item.phone}</p>}
 <p>Submitted {date(item.createdAt)}</p><p className="record-message">{item.message||item.details}</p>
 <label className="search">Status<select aria-label="Update request status" value={item.status} disabled={busy||!onStatusChange} onChange={e=>change(e.target.value)}>{(statuses[item.kind]||[item.status]).map(s=><option key={s} value={s}>{label(s)}</option>)}</select></label>
 {notice&&<p role="status">{notice}</p>}</article>:<div className="card"><p>Select a request to view its details.</p></div>}</div></>;
}

export function DashboardSummary({mode,summary=null}){
 const admin=mode==='admin';
 const cards=admin?[['Registered users','users'],['Contact messages','contacts'],['Quote requests','quotes'],['Applications','applications']]:[['My inquiries','inquiries'],['My applications','applications']];
 return <><div className="grid">{cards.map(([title,key])=><article className="card" key={key}><span className="eyebrow">{title}</span><h3>{summary?.[key]??'—'}</h3></article>)}</div>
 {!summary&&<p>Live counts are unavailable until account data is connected.</p>}</>;
}

export function AdminOverview({summary=null,requestPath="/admin/inquiries"}){
 return <><Heading eyebrow="Workspace" title="Admin dashboard">Overview of website activity and business requests.</Heading>
 <Section title="Activity overview"><DashboardSummary mode="admin" summary={summary}/></Section>
 <Section title="Manage requests"><div className="card"><h3>Contact and quote inquiries</h3><p>Review request details and track their current status.</p><Link className="text-link" to={requestPath}>Open inquiry workspace ↗</Link></div></Section></>;
}
export function InquiryPage({records=null,onStatusChange,initialStatus="all",dashboardPath="/admin"}){
 return <><Heading eyebrow="Admin workspace" title="Manage contact inquiries">Review contact messages and quote requests.</Heading>
 <Section title="Request workspace"><InquiryWorkspace key={initialStatus} records={records} onStatusChange={onStatusChange} initialStatus={initialStatus}/><p><Link className="text-link" to={dashboardPath}>Back to dashboard</Link></p></Section></>;
}
function ActivityHistory({title,items,emptyText}) {
 return <Section title={title}>
  {items===null?<p>History is currently unavailable.</p>:
   items.length?<div className="grid">{items.map((item,index)=><article className="card" key={item._id||index}>
    <span className="eyebrow">{label(item.status)}</span>
    <h3>{item.title||item.service||item.subject||'Activity'}</h3>
    {(item.details||item.message)&&<p>{item.details||item.message}</p>}
    {item.createdAt&&<small>{date(item.createdAt)}</small>}
   </article>)}</div>:<p>{emptyText}</p>}
 </Section>;
}
export function UserOverview({profile=null,summary=null,inquiries=null,applications=null}){
 return <><Heading eyebrow="Account workspace" title="User dashboard">Your profile and activity overview.</Heading>
 <Section title="Profile"><div className="card">{profile?<><h3>{profile.name}</h3><p>{profile.email}</p></>:<p>Profile data is unavailable until the account workflow is connected.</p>}</div></Section>
 <Section title="Activity"><DashboardSummary mode="user" summary={summary}/><p><Link className="text-link" to="/contact">Contact the team ↗</Link></p></Section>
 <ActivityHistory title="Inquiry history" items={inquiries} emptyText="No inquiries to show yet."/>
 <ActivityHistory title="Application history" items={applications} emptyText="No applications to show yet."/>
 </>;
}

