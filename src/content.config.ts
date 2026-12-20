import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    client: z.string().default(''),
    year: z.number().optional(),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().default(''),
    videoSrc: z.string().default(''),
    videoStartTime: z.number().default(0),
    featured: z.boolean().default(false),
    private: z.boolean().default(false), // see scripts/build-private.mjs
    order: z.number().default(99),
    role: z.string().default(''),
    tech: z.array(z.string()).default([]),
    videos: z.array(z.string()).default([]),
    credits: z.array(
      z.object({ role: z.string(), name: z.string(), url: z.string().optional() })
    ).default([]),
    links: z.array(
      z.object({ label: z.string(), url: z.string() })
    ).default([]),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    subtitle: z.string().default(''),
    status: z.enum(['active', 'archived', 'experiment']).default('active'),
    githubUrl: z.string().default(''),
    coverImage: z.string().default(''),
    labUrl: z.string().default(''),
    videoSrc: z.string().default(''),
    videoAspect: z.string().default(''),
    heroViewer: z.enum(['', 'cassvision-case']).default(''), // interactive hero in place of video/cover
    appStoreUrl: z.string().default(''),
    betaUrl: z.string().default(''),
    pageUrl: z.string().default(''), // a page of its own (e.g. /xenokit): the card links there, /research/<slug> redirects
    product: z.string().default(''), // set (how to get it, e.g. 'Free beta · Mac') when anyone can install or play it today: listed under Products, not Research
    instagramPosts: z.array(z.string()).default([]),
    videos: z.array(z.string()).default([]),
    credits: z.array(
      z.object({ role: z.string(), name: z.string(), url: z.string().optional() })
    ).default([]),
  }),
});

export const collections = { projects, research };
