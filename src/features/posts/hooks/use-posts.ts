import { useQuery } from '@tanstack/react-query';

import { postKeys } from '../api/keys';
import { listPosts } from '../api/posts-api';

export function usePosts() {
  return useQuery({ queryKey: postKeys.list(), queryFn: listPosts });
}
