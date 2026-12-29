import { createApiClient } from '@/shared/lib/api-client';

import { postSchema, postsSchema, type Post } from './schemas';

/** Public demo API. It lives here, not in `env`, so the example leaves with this folder. */
const client = createApiClient('https://jsonplaceholder.typicode.com');

const PAGE_SIZE = 20;

export async function listPosts(): Promise<Post[]> {
  return postsSchema.parse(await client.get(`/posts?_limit=${PAGE_SIZE}`));
}

export async function getPost(id: number): Promise<Post> {
  return postSchema.parse(await client.get(`/posts/${id}`));
}
