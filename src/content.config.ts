import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string().max(200), // short text for the card
			tags: z.array(z.string()), // e.g. ["Astro", "TypeScript"]
			repoUrl: z.url().optional(),
			demoUrl: z.url().optional(),
			cover: image().optional(), // image in src/assets/projects/
			order: z.number().default(0), // lower = appears first
			featured: z.boolean().default(false),
		}),
});

export const collections = { projects };
