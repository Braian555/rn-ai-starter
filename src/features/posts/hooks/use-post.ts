import { useQuery } from '@tanstack/react-query';

import { postKeys } from '../api/keys';
import { getPost } from '../api/posts-api';

export function usePost(id: number) {
  return useQuery({ queryKey: postKeys.detail(id), queryFn: () => getPost(id) });
}
