import React from 'react';
import {useCollection} from './useCollection';

export default function CompanyContacts({compact=false}) {
 const {items}=useCollection('/company'); const company=items[0];
 if(!company)return null;
 const links=(company.socialLinks||[]).filter(s=>/^https?:\/\//i.test(s.url));
 return <div className={compact?'company-contacts compact-contacts':'company-contacts'}>
 {company.email&&!/@example\./i.test(company.email)&&<a href={'mailto:'+company.email}>{company.email}</a>}
 {company.phone&&<a href={'tel:'+company.phone}>{company.phone}</a>}
 {company.address&&<p>{company.address}</p>}
 {!!links.length&&<div className="social-links">{links.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a>)}</div>}
 </div>;
}