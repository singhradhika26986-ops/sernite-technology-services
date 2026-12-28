import React from 'react';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import {Layout} from './Layout';
import SearchPage from './SearchPage';
import {AdminOverview,InquiryPage,UserOverview} from './BusinessWorkspace';
import {Home,About,Services,ServiceDetail,Industries,Work,CaseDetail,Blog,BlogDetail,Testimonials,Team,FAQ,Missing} from './Pages';
import {Contact,Quote,Careers,AccountPage} from './Forms';
import DemoWorkspace from './DemoWorkspace';
import './site.css';
export default function App(){return <BrowserRouter><Routes><Route element={<Layout/>}>
 <Route index element={<Home/>}/><Route path="search" element={<SearchPage/>}/><Route path="about" element={<About/>}/>
 <Route path="services" element={<Services/>}/><Route path="services/:slug" element={<ServiceDetail/>}/>
 <Route path="industries" element={<Industries/>}/><Route path="contact" element={<Contact/>}/>
 <Route path="portfolio" element={<Work mode="Our portfolio"/>}/><Route path="case-studies" element={<Work mode="Case studies"/>}/>
 <Route path="projects" element={<Work mode="Our projects"/>}/><Route path="projects/:slug" element={<CaseDetail projectView/>}/><Route path="case-studies/:slug" element={<CaseDetail/>}/>
 <Route path="team" element={<Team/>}/><Route path="careers" element={<Careers/>}/>
 <Route path="blog" element={<Blog/>}/><Route path="blog/:slug" element={<BlogDetail/>}/>
 <Route path="testimonials" element={<Testimonials/>}/><Route path="faq" element={<FAQ/>}/><Route path="quote" element={<Quote/>}/>
 <Route path="demo/workspace/:view" element={<DemoWorkspace/>}/>
 <Route path="dashboard" element={<UserOverview/>}/><Route path="admin" element={<AdminOverview/>}/><Route path="admin/inquiries" element={<InquiryPage/>}/>
 {[['register','User registration'],['login','User login']].map(([path,title])=><Route key={path} path={path} element={<AccountPage title={title}/>}/>)}
 <Route path="*" element={<Missing/>}/>
 </Route></Routes></BrowserRouter>}

