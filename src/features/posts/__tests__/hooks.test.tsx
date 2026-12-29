import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { postKeys } from '../api/keys';
import { getPost, listPosts } from '../api/posts-api';
import { usePost } from '../hooks/use-post';
import { usePosts } from '../hooks/use-posts';
import { posts } from './fixtures';

jest.mock('../api/posts-api');

function setup() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return { client, wrapper };
}

describe('posts hooks', () => {
  it('caches the list and each post under separate keys', async () => {
    jest.mocked(listPosts).mockResolvedValue(posts);
    jest.mocked(getPost).mockResolvedValue(posts[1]);
    const { client, wrapper } = setup();

    const list = await renderHook(() => usePosts(), { wrapper });
    await waitFor(() => expect(list.result.current.data).toEqual(posts));
    const detail = await renderHook(() => usePost(2), { wrapper });
    await waitFor(() => expect(detail.result.current.data).toEqual(posts[1]));

    expect(getPost).toHaveBeenCalledWith(2);
    expect(client.getQueryData(postKeys.list())).toEqual(posts);
    expect(client.getQueryData(postKeys.detail(2))).toEqual(posts[1]);
  });
});
