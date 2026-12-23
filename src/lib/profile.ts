// Validates src/data/profile.json at build time, so a typo fails the build
// instead of silently breaking the page.
import { z } from 'astro/zod';
import raw from '../data/profile.json';

const Profile = z.object({
  name: z.string(),
  siteName: z.string(),
  eyebrow: z.string(),
  headline: z.string(),
  tagline: z.string(),
  photo: z.string(),
  photoAlt: z.string(),
  cover: z.string(),
  coverAlt: z.string(),
  shareImage: z.string(),
  resumeUrl: z.string(),
  experience: z.array(z.string()).default([]),
  about: z.array(z.string()).min(1),
  proof: z.array(z.object({ value: z.string(), label: z.string() })).max(4),
  links: z.object({ linkedin: z.string(), github: z.string(), email: z.string(), substack: z.string().default('') }),
});

export const profile = Profile.parse(raw);
