# Business workspace views

The dashboard and inquiry components in client/src/BusinessWorkspace.jsx render business data supplied by their caller.

## Data

DashboardSummary accepts mode and a summary object. Admin counts use users, contacts, quotes and applications. User counts use inquiries and applications. UserOverview accepts a profile with name and email.

InquiryWorkspace accepts records and onStatusChange. A record has _id, kind (contact or quote), name, email, status, createdAt and the relevant subject/message or service/details. Optional fields include company and phone.

The status callback receives the record id, new status and kind. The caller is responsible for refreshing the records after a successful update. A failed callback produces an error message.

## Current limits

The routes currently display an unavailable state because account data and management integration are unfinished. No sample records are presented as real submissions. Registration and login are still incomplete. The local preview does not establish a working hosted deployment.
