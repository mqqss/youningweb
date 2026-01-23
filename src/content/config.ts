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

// 首页配置集合
export const homeCollection = defineCollection({
  type: 'data',
  schema: z.object({
    hero: z.object({
      title: z.string(),
      subtitleItems: z.array(z.object({
        label: z.string(),
        trait: z.string(),
      })),
      intro: z.array(z.string()),
      bgText: z.string(),
      bgRepeat: z.number().int().positive(),
      bgRows: z.number().int().positive(),
    }),
    about: z.object({
      title: z.string(),
      intro: z.string(),
      portraitText: z.string(),
      connectTitle: z.string(),
      connectLinks: z.array(z.object({
        label: z.string(),
        value: z.string(),
        href: z.string(),
      })),
      sections: z.array(z.object({
        title: z.string(),
        paragraphs: z.array(z.string()).optional(),
        experiences: z.array(z.object({
          year: z.string(),
          role: z.string(),
          company: z.string(),
          desc: z.string(),
        })).optional(),
      })),
    }),
  }),
});

export const collections = {
  posts: postsCollection,
  projects: projectsCollection,
  reading: readingCollection,
  home: homeCollection,
};
