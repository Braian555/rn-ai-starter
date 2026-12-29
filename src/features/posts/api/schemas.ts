import { z } from 'zod';

export const postSchema = z.object({
  id: z.number().int().positive(),
  title: z.string(),
  body: z.string(),
});

export const postsSchema = z.array(postSchema);

export type Post = z.infer<typeof postSchema>;

/** Route params are untrusted strings: only plain positive integers become a post id. */
export const postIdParamSchema = z
  .string()
  .regex(/^[1-9]\d*$/)
  .transform(Number)
  .pipe(z.number().int());
