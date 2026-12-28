require('dotenv').config();
const mongoose = require('mongoose');
const data = require('./demoContent.json');
const models = {
  companyprofiles: [require('../models/CompanyProfile'), 'displayName'],
  teammembers: [require('../models/TeamMember'), 'name'],
  projects: [require('../models/Project'), 'slug'],
  blogs: [require('../models/Blog'), 'slug'],
  testimonials: [require('../models/Testimonial'), 'authorName'],
  careers: [require('../models/Career'), 'title']
};

async function main() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required.');
  await mongoose.connect(process.env.MONGO_URI);
  try {
    for (const [collection, entries] of Object.entries(data)) {
      const [Model, key] = models[collection];
      let added = 0;
      for (const entry of entries) {
        if (collection === 'companyprofiles' && await Model.exists({
          published: true, displayName: { $ne: entry.displayName }
        })) continue;
        const now = new Date();
        const result = await Model.updateOne(
          { [key]: entry[key] },
          { $setOnInsert: { ...entry, createdAt: now, updatedAt: now,
            ...(collection === 'blogs' ? { publishedAt: now } : {}) } },
          { upsert: true, timestamps: false, runValidators: true }
        );
        added += result.upsertedCount;
      }
      console.log(collection + ': ' + added + ' demo records added');
    }
  } finally {
    await mongoose.disconnect();
  }
}

main().catch(err => { console.error(err.message); process.exitCode = 1; });

