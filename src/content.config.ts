import { defineCollection, z } from 'astro:content'
import { docsLoader } from '@astrojs/starlight/loaders'
import { docsSchema } from '@astrojs/starlight/schema'

// `last_verified` is the date someone last checked the page against the code (YYYY-MM-DD).
export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({ extend: z.object({ last_verified: z.coerce.date().optional() }) }),
  }),
}
