import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    articles: defineCollection({
      type: 'page',
      source: 'articles/*.md',

      // 文章集合的自定义字段
      schema: z.object({
        title: z.string().min(2).max(100),
        avatar: z.string().optional(),
        description: z.string().optional(),
        category: z.string().optional(),
        date: z.string(), 
        tags: z.array(z.string()).optional(),
      }),
    }),
  },
})
