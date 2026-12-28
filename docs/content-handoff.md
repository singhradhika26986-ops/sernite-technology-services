# Content handoff

The public site renders approved information from the database. These collections are empty by default; publishing sample information is not required.

## Company profile

The company API returns the most recently updated published CompanyProfile. Fields: displayName, overview, history, mission, vision, values, email, phone, address, socialLinks (an array of label and url), published. Supply only contact channels and social URLs approved by Sernite.

## Team

TeamMember fields: name, role, introduction, expertise (array of strings), photograph (image URL or supported upload path), displayOrder and published. Only published profiles are shown, ordered by displayOrder and name. Obtain permission for photographs and biographies.

## Projects

Project fields include title, slug, category, summary, description, techStack, coverImage, service (service slug), challenge, approach, deliverables (array of strings) and outcomes. Published records appear in portfolio, project and case study views. Use evidence for actual outcomes. The bundled examples are illustrative concepts.

## Articles

Blog fields include title, slug, excerpt, content, tags, coverImage, authorName, isPublished and publishedAt. Supply a real approved byline and imagery before publication.

## Review checklist

Confirm descriptions and claims with the client; replace illustrative projects and sample roles with approved records. Confirm permission for all photos and testimonials. The administrative editing interface remains a separate deliverable.
