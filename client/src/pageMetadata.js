import {services} from './catalog';

const pages={
 '/search':['Search','Search Sernite services, projects and articles.'],
 '/':['Technology Services','Explore Sernite technology services, projects and business solutions.'],
 '/about':['About Sernite','Learn about Sernite, its mission and approach to technology delivery.'],
 '/services':['Our Services','Explore web, mobile, cloud, design and business software services.'],
 '/industries':['Industries','Explore technology solutions for different business sectors.'],
 '/contact':['Contact Us','Send a message to the Sernite team.'],
 '/quote':['Request a Quote','Share your project requirements with the Sernite team.'],
 '/portfolio':['Portfolio','Explore Sernite project highlights and case studies.'],
 '/case-studies':['Case Studies','Explore project challenges, approaches and deliverables.'],
 '/projects':['Projects','Browse project scope and technology choices.'],
 '/team':['Our Team','Meet the people and disciplines behind Sernite.'],
 '/careers':['Careers','Explore open roles and submit an application.'],
 '/blog':['Insights','Read articles on building and operating digital products.'],
 '/testimonials':['Testimonials','Read published client perspectives.'],
 '/faq':['Frequently Asked Questions','Find answers about projects, timelines and support.']
};

export function pageMetadata(path) {
 const parts=path.split('/').filter(Boolean);
 if(parts[0]==='services'&&parts[1]){
  const service=services.find(s=>s.slug===parts[1]);
  if(service)return [service.title,service.solution];
 }
 if(parts.length>1&&['blog','projects','case-studies'].includes(parts[0])){
  const parent=pages['/'+parts[0]];
  return [parent[0]+' Details',parent[1]];
 }
 return pages[path.replace(/\/$/,'')||'/']||['Sernite','Sernite Technology Services'];
}