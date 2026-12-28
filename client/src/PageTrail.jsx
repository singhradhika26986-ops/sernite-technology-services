import React from 'react';
import {Link} from 'react-router-dom';

export default function PageTrail({items}) {
 return <nav className="page-trail wrap" aria-label="Breadcrumb">
 <Link to="/">Home</Link>{items.map((item,i)=><React.Fragment key={i}><span aria-hidden="true">/</span>
 {item.to?<Link to={item.to}>{item.label}</Link>:<span aria-current="page">{item.label}</span>}</React.Fragment>)}
 </nav>;
}