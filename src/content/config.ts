import { defineCollection, z } from 'astro:content';

// 文章集合
export const postsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    category: z.string(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional().default(false),
  }),
});

// 项目集合
export const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    role: z.string().optional(),
    date: z.string(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional().default(false),
  }),
});

// 阅读集合
export const readingCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    author: z.string(),
    year: z.string(),
    cover: z.string().optional(),
    summary: z.string(),
    tags: z.array(z.string()).optional(),
    douban: z.object({
      rating: z.string(),
      reviews: z.string(),
      link: z.string(),
    }).optional(),
    link: z.string().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = {
  posts: postsCollection,
  projects: projectsCollection,
  reading: readingCollection,
};