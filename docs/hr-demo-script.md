# HR demonstration script

## Opening (20 seconds)

“Hello, I’m presenting the Sernite Technology Services website. The current build includes the public React experience and Express business APIs. I’ll show the service discovery and enquiry flow, then explain the remaining delivery milestones.”

## Website walkthrough (2–3 minutes)

1. Open http://localhost:5001. Show the hero, navigation, services and quote action.
2. Open Services, then Web Development and Mobile App Development. Explain the service-specific challenge, tools, deliverables and workflow.
3. Open Portfolio and Case Studies. Explain that the current projects are illustrative examples.
4. Open Insights and select an article. Show search and the article detail view.
5. Open Careers. Explain that the listed role is a demonstration role. Show the application form.
6. Open Request a Quote. Use clearly fictional contact information and a short example project brief. Submit and show the confirmation. The preview stores the request in its temporary MongoDB instance.
7. Show the mobile navigation at a narrow browser width.
8. Open the 30-page gallery and explain the status labels.

## Closing (30 seconds)

“Thirteen pages have their core public content and navigation implemented, twelve are partial and five account or administration workflows remain pending. The local preview demonstrates the public data flows. Client-approved profiles, testimonials and project content, the remaining account and admin workflows, the intended database connection and public deployment are still outstanding.”

## Questions

**Is it live?** The preview runs on this computer at http://localhost:5001. A public deployment has not been published.

**Is the database real?** The preview uses an isolated temporary MongoDB instance. Data may reset when the preview restarts. The configured Atlas connection was unavailable during testing.

**Are all 30 pages complete?** No. All 30 routes have a visible view. The page estimate is 63.3% using 13 implemented, 12 partial and 5 pending pages. Five views currently show status information only.

**Can HR view it remotely?** Share the offline gallery archive and preview recording. The local website address is available only on this computer. A hosted URL is a separate pending deliverable.
