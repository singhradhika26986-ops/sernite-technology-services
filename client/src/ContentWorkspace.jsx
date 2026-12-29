import React, { useState } from 'react';
import { Section } from './Layout';

const fields = {
  blogs: [
    ['title', 'Title', 'text', true], ['slug', 'URL name', 'text', true],
    ['excerpt', 'Summary', 'textarea'], ['content', 'Article', 'textarea', true],
    ['authorName', 'Author', 'text'], ['coverImage', 'Cover image URL', 'url'], ['isPublished', 'Published', 'checkbox']
  ],
  projects: [
    ['title', 'Title', 'text', true], ['slug', 'URL name', 'text', true],
    ['category', 'Category', 'text'], ['summary', 'Summary', 'textarea'],
    ['description', 'Description', 'textarea', true], ['challenge', 'Challenge', 'textarea'],
    ['approach', 'Approach', 'textarea'], ['outcomes', 'Outcomes', 'textarea'],
    ['service', 'Service slug', 'text'], ['coverImage', 'Cover image URL', 'url'],
    ['techStack', 'Technologies, one per line', 'list'], ['deliverables', 'Deliverables, one per line', 'list'],
    ['status', 'Publication status', 'projectStatus']
  ],
  testimonials: [
    ['authorName', 'Attribution', 'text', true], ['role', 'Role', 'text'],
    ['company', 'Company', 'text'], ['quote', 'Feedback', 'textarea', true],
    ['isApproved', 'Approved for publication', 'checkbox']
  ],
  careers: [
    ['title', 'Role title', 'text', true], ['department', 'Department', 'text', true],
    ['location', 'Location', 'text'], ['employmentType', 'Employment type', 'text'],
    ['description', 'Description', 'textarea', true], ['requirements', 'Requirements, one per line', 'list'],
    ['isOpen', 'Open role', 'checkbox']
  ]
};

const names = { blogs: 'Blog posts', projects: 'Projects', testimonials: 'Testimonials', careers: 'Careers' };
const recordName = item => item.title || item.authorName || 'Untitled';

export default function ContentWorkspace({ collections = null, onSave, onDelete }) {
  const [collection, setCollection] = useState('blogs');
  const [draft, setDraft] = useState(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const items = collections?.[collection] || [];

  function selectCollection(value) {
    setCollection(value);
    setDraft(null);
    setNotice('');
    setConfirmDelete(false);
  }
  function edit(item) {
    setDraft({ ...item });
    setNotice('');
    setConfirmDelete(false);
  }
  function update(key, value) {
    setDraft(previous => ({ ...previous, [key]: value }));
  }
  async function save(event) {
    event.preventDefault();
    if (!onSave) return;
    setBusy(true);
    setNotice('');
    try {
      await onSave(collection, draft);
      setDraft(null);
      setNotice('Changes saved.');
    } catch {
      setNotice('Changes could not be saved. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  async function remove() {
    if (!onDelete || !draft?._id) return;
    setBusy(true);
    try {
      await onDelete(collection, draft._id);
      setDraft(null);
      setNotice('Record deleted.');
    } catch {
      setNotice('Record could not be deleted. Please try again.');
    } finally {
      setBusy(false);
      setConfirmDelete(false);
    }
  }

  if (!collections) return <p>Content records are currently unavailable.</p>;
  return <Section title="Content management">
    <div className="filter-bar">
      <label className="search">Content type
        <select value={collection} onChange={event => selectCollection(event.target.value)}>
          {Object.entries(names).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select>
      </label>
      <button className="button" type="button" disabled={!onSave || busy} onClick={() => edit({})}>Add record</button>
    </div>
    {notice && <p className="notice" role="status">{notice}</p>}
    <div className="split">
      <div className="record-list">
        {items.length ? items.map(item => <button type="button" className={'record-row ' + (draft?._id === item._id ? 'selected' : '')}
          key={item._id} onClick={() => edit(item)} disabled={busy}>{recordName(item)}</button>) : <p>No records in this collection.</p>}
      </div>
      {draft && <form className="form" onSubmit={save}>
        <h3>{draft._id ? 'Edit record' : 'New record'}</h3>
        {fields[collection].map(([key, label, type, required]) => <label key={key}>{label}
          {type === 'list' ? <textarea rows={4} value={(draft[key] || []).join('\n')}
              onChange={e => update(key, e.target.value.split('\n'))}/> :
            type === 'textarea' ? <textarea rows={5} required={required} value={draft[key] || ''} onChange={e => update(key, e.target.value)}/> :
            type === 'checkbox' ? <input type="checkbox" checked={!!draft[key]} onChange={e => update(key, e.target.checked)}/> :
            type === 'projectStatus' ? <select value={draft[key] || 'draft'} onChange={e => update(key, e.target.value)}>
              <option value="draft">Draft</option><option value="published">Published</option>
            </select> : <input type={type} required={required} value={draft[key] || ''} onChange={e => update(key, e.target.value)}/>}
        </label>)}
        <div className="actions">
          <button className="button" disabled={busy || !onSave}>Save</button>
          <button type="button" className="outline" disabled={busy} onClick={() => setDraft(null)}>Cancel</button>
          {draft._id && onDelete && <button type="button" className="outline" disabled={busy} onClick={() => setConfirmDelete(true)}>Delete</button>}
        </div>
        {confirmDelete && <div className="notice">
          <p>Delete this record?</p>
          <div className="actions">
            <button type="button" className="button" disabled={busy} onClick={remove}>Confirm delete</button>
            <button type="button" className="outline" onClick={() => setConfirmDelete(false)}>Cancel</button>
          </div>
        </div>}
      </form>}
    </div>
  </Section>;
}
