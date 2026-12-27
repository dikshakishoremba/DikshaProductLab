// Content "slots" for the site. Each collection is a folder (or file) of data;
// the pages only render what lives here, so updating the site = editing content.
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tag: z.string(),
    summary: z.string(),
    result: z.string().default(''),
    thumbnail: z.string().optional(),
    thumbnailAlt: z.string().default(''),
    video: z.string().optional(),
    status: z.enum(['shipped', 'in use', 'building', 'paused']),
    order: z.number().default(99),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const problems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/problems' }),
  schema: z.object({
    title: z.string(),
    area: z.string(),
    status: z.enum(['draft', 'exploring', 'shipped']),
    date: z.coerce.date(),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

const media = defineCollection({
  loader: file('./src/data/media.json'),
  schema: z.object({
    type: z.enum(['video', 'post', 'talk']),
    title: z.string(),
    url: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

// Everything on /projects. A project needs only a name, summary and status to
// appear; its buttons show up as the links are filled in.
const apps = defineCollection({
  loader: file('./src/data/apps.json'),
  schema: z.object({
    name: z.string(),
    summary: z.string(),
    status: z.enum(['live', 'building', 'coming soon']),
    order: z.number().default(99),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    openUrl: z.url().optional(),
    codeUrl: z.url().optional(),
    codePrivate: z.boolean().default(false),
    caseStudy: reference('projects').optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, problems, media, apps };
