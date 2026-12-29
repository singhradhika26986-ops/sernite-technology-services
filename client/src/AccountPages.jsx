import React,{useEffect,useState} from 'react';
import {AdminOverview,InquiryPage,UserOverview} from './BusinessWorkspace';
import {request} from './businessApi';
import {useAuth} from './auth';
import ContentWorkspace from './ContentWorkspace';
import {Section} from './Layout';

function useLoad(load){
 const [state,setState]=useState({data:null,error:''});
 useEffect(()=>{
  let active=true;
  load().then(data=>{if(active)setState({data,error:''})}).catch(err=>{if(active)setState({data:null,error:err.message})});
  return ()=>{active=false};
 },[load]);
 return [state,setState];
}
function Bar({error}){
 const {logout}=useAuth();
 return <div className="wrap actions" style={{paddingBlock:'1.5rem'}}>{error&&<p className="notice error" role="alert">{error}</p>}<button type="button" className="outline" onClick={logout}>Sign out</button></div>;
}
const loadMine=()=>Promise.all([request('/inquiries'),request('/applications/mine')]).then(([inquiries,applications])=>
 ({inquiries,applications:applications.map(a=>({...a,title:a.job?.title||'Removed role'}))}));
export function UserDashboard(){
 const {account}=useAuth();const [{data,error}]=useLoad(loadMine);
 return <><UserOverview profile={account} inquiries={data?.inquiries??null} applications={data?.applications??null} summary={data&&{inquiries:data.inquiries.length,applications:data.applications.length}}/><Bar error={error}/></>;
}
const loadStats=()=>request('/admin/stats').then(s=>({...s,quotes:s.quotes??s.inquiries}));
export function AdminDashboard(){
 const [{data,error}]=useLoad(loadStats);
 return <><AdminOverview summary={data}/><AdminContent/><Bar error={error}/></>;
}
const loadRecords=()=>Promise.all([request('/inquiries'),request('/contacts')]).then(([quotes,contacts])=>
 [...quotes.map(r=>({...r,kind:'quote'})),...contacts.map(r=>({...r,kind:'contact'}))].sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))));
export function AdminInquiries(){
 const [{data,error},setState]=useLoad(loadRecords);
 async function change(id,status,kind){
  await request(`/${kind==='quote'?'inquiries':'contacts'}/${id}/status`,{method:'PATCH',body:JSON.stringify({status})});
  setState(s=>({...s,data:s.data.map(r=>r._id===id?{...r,status}:r)}));
 }
 return <><InquiryPage records={data} onStatusChange={change}/><Bar error={error}/></>;
}

const sources={blogs:'/blogs/admin/all',projects:'/projects/admin/all',testimonials:'/manage/testimonials',careers:'/manage/careers',applications:'/manage/applications'};
const writes={blogs:'/blogs',projects:'/projects',testimonials:'/manage/testimonials',careers:'/careers'};
const loadContent=()=>Promise.all(Object.entries(sources).map(([key,path])=>request(path).then(items=>[key,items]))).then(Object.fromEntries);
function AdminContent(){
 const [{data,error},setState]=useLoad(loadContent);const [notice,setNotice]=useState('');
 const reload=async()=>{const next=await loadContent();setState({data:next,error:''})};
 async function save(type,draft){
  await request(writes[type]+(draft._id?'/'+draft._id:''),{method:draft._id?'PUT':'POST',body:JSON.stringify(draft)});
  await reload();
 }
 async function remove(type,id){await request(writes[type]+'/'+id,{method:'DELETE'});await reload()}
 async function setStatus(id,status){
  setNotice('');
  try{await request('/manage/applications/'+id,{method:'PATCH',body:JSON.stringify({status})});await reload();setNotice('Status updated.')}
  catch(err){setNotice(err.message)}
 }
 if(error)return <p className="wrap notice error" role="alert">{error}</p>;
 if(!data)return <p className="wrap section">Loading content…</p>;
 return <><ContentWorkspace collections={data} onSave={save} onDelete={remove}/>
  <Section title="Job applications">{notice&&<p className="notice" role="status">{notice}</p>}
   {data.applications.length?<div className="grid">{data.applications.map(a=><article className="card" key={a._id}>
    <span className="eyebrow">{a.job?.title||'Removed role'}</span><h3>{a.name}</h3><p>{a.email}</p>{a.message&&<p>{a.message}</p>}
    {/^https?:\/\//i.test(a.resumeUrl)&&<a className="text-link" href={a.resumeUrl} target="_blank" rel="noopener noreferrer">Open resume ↗</a>}
    <label className="search">Status<select value={a.status} onChange={e=>setStatus(a._id,e.target.value)}>{['new','reviewing','closed'].map(s=><option key={s}>{s}</option>)}</select></label>
   </article>)}</div>:<p>No applications yet.</p>}
  </Section></>;
}
