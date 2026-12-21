import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// "work" entries live in src/content/work/<lang>/*.md (lang: en | es).
// The id keeps the locale folder, e.g. en/tire-asset-management; the part
// after the folder is the URL slug at /work/<slug> (and /en/work/<slug>).
// Use the same filename in both locale folders.
const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(160),
      role: z.string(),
      // Start of the project; drives the displayed period.
      date: z.coerce.date(),
      // End of the project; omit it for ongoing work ("Present").
      endDate: z.coerce.date().optional(),
      // Short context line, e.g. "Client project · Final degree project".
      context: z.string().optional(),
      // Display order (ascending); ties fall back to newest first.
      order: z.number().int().default(100),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      url: z.url().optional(),
      repo: z.url().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { work };
