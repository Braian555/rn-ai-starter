import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { Card, Text } from '@/shared/ui';

import type { Post } from '../api/schemas';

export function PostListItem({ post }: { post: Post }) {
  return (
    <Link href={{ pathname: '/posts/[id]', params: { id: String(post.id) } }} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={post.title}>
        <Card className="gap-1">
          <Text className="font-semibold">{post.title}</Text>
          <Text variant="muted" numberOfLines={2}>
            {post.body}
          </Text>
        </Card>
      </Pressable>
    </Link>
  );
}
