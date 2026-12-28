import React, { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Heading, Section } from './Layout';
import { AdminOverview, InquiryPage, UserOverview } from './BusinessWorkspace';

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
  const selectedView = ['user', 'admin', 'inquiries'].includes(view) ? view : 'user';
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
  return <>
    <Heading eyebrow="Website preview" title="Demo workspace">Fictional records for reviewing the dashboard layouts. Changes last until this page is refreshed.</Heading>
    <Section title="Preview navigation">
      <div className="chips">
        {[['user', 'User dashboard'], ['admin', 'Admin dashboard'], ['inquiries', 'Inquiry management']].map(([path, title]) =>
          <Link key={path} aria-current={selectedView === path ? 'page' : undefined} to={'/demo/workspace/' + path}>{title}</Link>)}
      </div>
      <p className="notice">Demo only. These records do not represent real users or submissions.</p>
      <button className="outline" type="button" onClick={() => setRecords(initialRecords.map(record => ({ ...record })))}>Reset demo records</button>
    </Section>
    {selectedView === 'user' && <>
      <UserOverview profile={{ name: 'Demo Visitor A', email: 'visitor-a@example.com' }} summary={{ inquiries: userRecords.length, applications: 1 }}/>
      <Section title="Recent demo inquiries">
        {userRecords.map(record => <article className="card" key={record._id}>
          <span className="eyebrow">{record.status}</span><h3>{record.service || record.subject}</h3><p>{record.details || record.message}</p>
        </article>)}
      </Section>
      <Section title="Demo application history"><article className="card"><h3>Demo Frontend Engineer</h3><p>Example application · Under review</p></article></Section>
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
    {selectedView === 'inquiries' && <InquiryPage records={records} onStatusChange={changeStatus} initialStatus={initialStatus} dashboardPath="/demo/workspace/admin"/>}
  </>;
}


