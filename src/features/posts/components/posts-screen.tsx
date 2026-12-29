import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native';

import { Screen, Text } from '@/shared/ui';

import { usePosts } from '../hooks/use-posts';
import { PostListItem } from './post-list-item';
import { PostsError } from './posts-error';
import { PostsLoading } from './posts-loading';

export function PostsScreen() {
  const { t } = useTranslation();
  return (
    <Screen>
      <Text variant="title" accessibilityRole="header">
        {t('posts.title')}
      </Text>
      <PostList />
    </Screen>
  );
}

function PostList() {
  const { t } = useTranslation();
  const { data, isPending, isFetching, refetch } = usePosts();

  if (isPending) return <PostsLoading />;
  if (!data) {
    return (
      <PostsError message={t('posts.error')} retrying={isFetching} onRetry={() => void refetch()} />
    );
  }
  return (
    <FlatList
      className="flex-1"
      contentContainerClassName="gap-3"
      data={data}
      keyExtractor={(post) => String(post.id)}
      renderItem={({ item }) => <PostListItem post={item} />}
      ListEmptyComponent={<Text variant="muted">{t('posts.empty')}</Text>}
    />
  );
}
