import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import type { ReactNode } from 'react';

import '@/shared/i18n';
import { ApiError } from '@/shared/lib/api-client';

import { PostDetailScreen, PostsScreen } from '..';
import { getPost, listPosts } from '../api/posts-api';
import { posts } from './fixtures';

jest.mock('../api/posts-api');

const mockListPosts = jest.mocked(listPosts);
const mockGetPost = jest.mocked(getPost);
const networkError = new ApiError('Network request failed', { kind: 'network' });

/** Renders the real screens in an in-memory router, so links and params are exercised too. */
function open(initialUrl: string) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderRouter(
    { 'posts/index': PostsScreen, 'posts/[id]': PostDetailScreen },
    { initialUrl, wrapper },
  );
}

beforeEach(() => {
  mockListPosts.mockReset();
  mockGetPost.mockReset();
});

afterEach(() => {
  jest.useRealTimers();
});

describe('PostsScreen', () => {
  it('shows a loading state while the posts are requested', async () => {
    mockListPosts.mockReturnValue(new Promise(() => undefined));
    await open('/posts');
    expect(screen.getByRole('progressbar', { name: 'Loading…' })).toBeOnTheScreen();
  });

  it('shows an empty state', async () => {
    mockListPosts.mockResolvedValue([]);
    await open('/posts');
    expect(await screen.findByText('No posts yet.')).toBeOnTheScreen();
  });

  it('shows an error and recovers after a retry', async () => {
    mockListPosts.mockRejectedValueOnce(networkError).mockResolvedValueOnce(posts);
    await open('/posts');
    expect(await screen.findByRole('alert')).toHaveTextContent(/Could not load the posts/);

    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('First post')).toBeOnTheScreen();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('opens a post and goes back to the list', async () => {
    mockListPosts.mockResolvedValue(posts);
    mockGetPost.mockResolvedValue(posts[1]);
    await open('/posts');

    await fireEvent.press(await screen.findByRole('link', { name: 'Second post' }));
    expect(await screen.findByRole('header', { name: 'Second post' })).toBeOnTheScreen();
    expect(screen).toHavePathname('/posts/2');
    expect(mockGetPost).toHaveBeenCalledWith(2);

    await fireEvent.press(screen.getByRole('button', { name: 'Back to posts' }));
    expect(screen).toHavePathname('/posts');
  });
});

describe('PostDetailScreen', () => {
  it('opens from a deep link', async () => {
    mockGetPost.mockResolvedValue(posts[0]);
    await open('/posts/1');
    expect(await screen.findByText('Body of the first post')).toBeOnTheScreen();
  });

  it('does not request anything when the id is invalid', async () => {
    await open('/posts/abc');
    expect(screen.getByRole('alert')).toHaveTextContent('This post does not exist.');
    expect(mockGetPost).not.toHaveBeenCalled();
  });

  it('says that the post does not exist on a 404, without offering a retry', async () => {
    mockGetPost.mockRejectedValue(new ApiError('Not found', { kind: 'http', status: 404 }));
    await open('/posts/999');
    expect(await screen.findByRole('alert')).toHaveTextContent('This post does not exist.');
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull();
  });

  it('shows an error and recovers after a retry', async () => {
    mockGetPost.mockRejectedValueOnce(networkError).mockResolvedValueOnce(posts[0]);
    await open('/posts/1');
    expect(await screen.findByRole('alert')).toHaveTextContent(/Could not load this post/);

    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Body of the first post')).toBeOnTheScreen();
  });
});
