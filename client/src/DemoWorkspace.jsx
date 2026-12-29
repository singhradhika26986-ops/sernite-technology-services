import React, { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Heading, Section } from './Layout';
import { AdminOverview, InquiryPage, UserOverview } from './BusinessWorkspace';
import ContentWorkspace from './ContentWorkspace';
import demoContent from '../../server/src/seed/demoContent.json';

const initialRecords = [
  { _id: 'demo-1', kind: 'quote', name: 'Demo Visitor A', email: 'visitor-a@example.com', company: 'Example Studio', service: 'Web Development', details: 'A sample website redesign request.', status: 'pending', createdAt: '2026-12-20T10:00:00Z' },
  { _id: 'demo-2', kind: 'contact', name: 'Demo Visitor B', email: 'visitor-b@example.com', subject: 'Mobile app question', message: 'A sample question about mobile app delivery.', status: 'new', createdAt: '2026-12-21T11:30:00Z' },
  { _id: 'demo-3', kind: 'quote', name: 'Demo Visitor C', email: 'visitor-c@example.com', company: 'Example Retail', service: 'Cloud Computing', details: 'A sample cloud planning request.', status: 'contacted', createdAt: '2026-12-22T09:00:00Z' }
];

export default function DemoWorkspace() {
  const { view = 'user' } = useParams();
  const [params] = useSearchParams();
  const allowedStatuses = ['pending', 'new', 'in-review', 'resolved', 'contacted', 'quoted', 'closed'];
  const requestedStatus = params.get('status');
  const initialStatus = allowedStatuses.includes(requestedStatus) ? requestedStatus : 'all';
  const [records, setRecords] = useState(() => initialRecords.map(record => ({ ...record })));
  const [content, setContent] = useState(() => Object.fromEntries(
    ['blogs', 'projects', 'testimonials', 'careers'].map(key => [
      key, (demoContent[key] || []).map((item, index) => ({ ...item, _id: key + '-' + index }))
    ])
  ));
  const selectedView = ['user', 'admin', 'inquiries', 'content'].includes(view) ? view : 'user';
  const userRecords = records.filter(record => record._id === 'demo-1');
  const summary = {
    users: 3,
    contacts: records.filter(record => record.kind === 'contact').length,
    quotes: records.filter(record => record.kind === 'quote').length,
    applications: 1
  };
  async function changeStatus(id, status) {
    setRecords(previous => previous.map(record => record._id === id ? { ...record, status } : record));
  }
  async function saveContent(collection, item) {
    setContent(previous => {
      const id = item._id || 'demo-' + Date.now();
      const exists = previous[collection].some(record => record._id === id);
      const updated = { ...item, _id: id };
      return { ...previous, [collection]: exists
        ? previous[collection].map(record => record._id === id ? updated : record)
        : [...previous[collection], updated] };
    });
  }
  async function deleteContent(collection, id) {
    setContent(previous => ({ ...previous, [collection]: previous[collection].filter(record => record._id !== id) }));
  }
  return <>
    <Heading eyebrow="Website preview" title="Demo workspace">Fictional records for reviewing the dashboard layouts. Changes last until this page is refreshed.</Heading>
    <Section title="Preview navigation">
      <div className="chips">
        {[['user', 'User dashboard'], ['admin', 'Admin dashboard'], ['inquiries', 'Inquiry management'], ['content', 'Content management']].map(([path, title]) =>
          <Link key={path} aria-current={selectedView === path ? 'page' : undefined} to={'/demo/workspace/' + path}>{title}</Link>)}
      </div>
      <p className="notice">Demo only. These records do not represent real users or submissions.</p>
      <button className="outline" type="button" onClick={() => setRecords(initialRecords.map(record => ({ ...record })))}>Reset demo records</button>
    </Section>
    {selectedView === 'user' && <>
      <UserOverview
        profile={{ name: 'Demo Visitor A', email: 'visitor-a@example.com' }}
        summary={{ inquiries: userRecords.length, applications: 1 }}
        inquiries={userRecords}
        applications={[{ _id: 'demo-application-1', title: 'Demo Frontend Engineer', status: 'under-review' }]}
      />
    </>}
    {selectedView === 'admin' && <>
      <AdminOverview summary={summary} requestPath="/demo/workspace/inquiries"/>
      <Section title="Requests by status">
        <div className="grid">
          {allowedStatuses.map(status => {
            const count = records.filter(record => record.status === status).length;
            return count ? <Link className="card" key={status} to={'/demo/workspace/inquiries?status=' + status}>
              <span className="eyebrow">{status.replace(/-/g, ' ')}</span><h3>{count} request{count === 1 ? '' : 's'}</h3>
              <span className="text-link">Review requests ↗</span>
            </Link> : null;
          })}
        </div>
      </Section>
    </>}
    {selectedView === 'content' && <ContentWorkspace collections={content} onSave={saveContent} onDelete={deleteContent}/>}
    {selectedView === 'inquiries' && <InquiryPage records={records} onStatusChange={changeStatus} initialStatus={initialStatus} dashboardPath="/demo/workspace/admin"/>}
  </>;
}



