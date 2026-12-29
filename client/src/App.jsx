import React, { lazy, Suspense } from 'react';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import {Layout} from './Layout';
import SearchPage from './SearchPage';
import './site.css';
import {AuthProvider,RequireRole} from './auth';

const page = (load, name) => lazy(() => load().then(module => ({ default: module[name] })));
const publicPages = () => import('./Pages');
const forms = () => import('./Forms');
const workspace = () => import('./BusinessWorkspace');
const Home = page(publicPages, 'Home');
const About = page(publicPages, 'About');
const Services = page(publicPages, 'Services');
const ServiceDetail = page(publicPages, 'ServiceDetail');
const Industries = page(publicPages, 'Industries');
const Work = page(publicPages, 'Work');
const CaseDetail = page(publicPages, 'CaseDetail');
const Blog = page(publicPages, 'Blog');
const BlogDetail = page(publicPages, 'BlogDetail');
const Testimonials = page(publicPages, 'Testimonials');
const Team = page(publicPages, 'Team');
const FAQ = page(publicPages, 'FAQ');
const Missing = page(publicPages, 'Missing');
const Contact = page(forms, 'Contact');
const Quote = page(forms, 'Quote');
const Careers = page(forms, 'Careers');
const Login = page(() => import('./AccountForms'), 'Login');
const Register = page(() => import('./AccountForms'), 'Register');
const account = () => import('./AccountPages');
const UserDashboard = page(account, 'UserDashboard');
const AdminDashboard = page(account, 'AdminDashboard');
const AdminInquiries = page(account, 'AdminInquiries');
const DemoWorkspace = lazy(() => import('./DemoWorkspace'));
export default function App(){return <AuthProvider><BrowserRouter><Suspense fallback={<p className="wrap section" role="status">Loading page...</p>}><Routes><Route element={<Layout/>}>
 <Route index element={<Home/>}/><Route path="search" element={<SearchPage/>}/><Route path="about" element={<About/>}/>
 <Route path="services" element={<Services/>}/><Route path="services/:slug" element={<ServiceDetail/>}/>
 <Route path="industries" element={<Industries/>}/><Route path="contact" element={<Contact/>}/>
 <Route path="portfolio" element={<Work mode="Our portfolio"/>}/><Route path="case-studies" element={<Work mode="Case studies"/>}/>
 <Route path="projects" element={<Work mode="Our projects"/>}/><Route path="projects/:slug" element={<CaseDetail projectView/>}/><Route path="case-studies/:slug" element={<CaseDetail/>}/>
 <Route path="team" element={<Team/>}/><Route path="careers" element={<Careers/>}/>
 <Route path="blog" element={<Blog/>}/><Route path="blog/:slug" element={<BlogDetail/>}/>
 <Route path="testimonials" element={<Testimonials/>}/><Route path="faq" element={<FAQ/>}/><Route path="quote" element={<Quote/>}/>
 <Route path="demo/workspace/:view" element={<DemoWorkspace/>}/>
 <Route path="register" element={<Register/>}/><Route path="login" element={<Login/>}/>
 <Route path="dashboard" element={<RequireRole type="user"><UserDashboard/></RequireRole>}/>
 <Route path="admin" element={<RequireRole type="admin"><AdminDashboard/></RequireRole>}/>
 <Route path="admin/inquiries" element={<RequireRole type="admin"><AdminInquiries/></RequireRole>}/>
 <Route path="*" element={<Missing/>}/>
 </Route></Routes></Suspense></BrowserRouter></AuthProvider>}

