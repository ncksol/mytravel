import { defineCollection, z } from 'astro:content';

const tripSchema = z.object({
  title: z.string().optional(),
});

const japan2026 = defineCollection({
  type: 'content',
  schema: tripSchema,
});

const jersey2026 = defineCollection({
  type: 'content',
  schema: tripSchema,
});

const menton2026 = defineCollection({
  type: 'content',
  schema: tripSchema,
});

const morocco2027 = defineCollection({
  type: 'content',
  schema: tripSchema.extend({
    title: z.string(),
    description: z.string(),
    order: z.number().int().positive(),
  }),
});

export const collections = { japan2026, jersey2026, menton2026, morocco2027 };
