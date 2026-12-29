import { getPost, listPosts } from '../api/posts-api';
import { postIdParamSchema } from '../api/schemas';
import { posts } from './fixtures';

const mockFetch = jest.fn();
const originalFetch = global.fetch;

const respondWith = (body: unknown) =>
  mockFetch.mockResolvedValue({ ok: true, status: 200, text: async () => JSON.stringify(body) });

beforeEach(() => {
  mockFetch.mockReset();
  global.fetch = mockFetch as unknown as typeof fetch;
});

afterEach(() => {
  global.fetch = originalFetch;
});

describe('posts api', () => {
  it('lists the posts, keeping only the known fields', async () => {
    respondWith(posts.map((post) => ({ ...post, userId: 1 })));
    await expect(listPosts()).resolves.toEqual(posts);
    expect(mockFetch.mock.calls[0][0]).toBe('https://jsonplaceholder.typicode.com/posts?_limit=20');
  });

  it('gets one post', async () => {
    respondWith(posts[0]);
    await expect(getPost(1)).resolves.toEqual(posts[0]);
    expect(mockFetch.mock.calls[0][0]).toBe('https://jsonplaceholder.typicode.com/posts/1');
  });

  it('rejects malformed responses', async () => {
    respondWith([{ id: 'one', title: null }]);
    await expect(listPosts()).rejects.toMatchObject({ name: 'ZodError' });
    await expect(getPost(1)).rejects.toMatchObject({ name: 'ZodError' });
  });

  it('exposes the status of a failed request', async () => {
    mockFetch.mockResolvedValue({ ok: false, status: 404 });
    await expect(getPost(999)).rejects.toMatchObject({ name: 'ApiError', status: 404 });
  });
});

describe('postIdParamSchema', () => {
  it('accepts a positive integer', () => {
    expect(postIdParamSchema.parse('42')).toBe(42);
  });

  it.each([undefined, '', '0', '-1', '1.5', '1e3', '0x10', 'abc', '1/../2', '9'.repeat(30), ['1']])(
    'rejects %p',
    (value) => {
      expect(postIdParamSchema.safeParse(value).success).toBe(false);
    },
  );
});
