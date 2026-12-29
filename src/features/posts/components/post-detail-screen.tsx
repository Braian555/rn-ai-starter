import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';

import { ApiError } from '@/shared/lib/api-client';
import { Button, ErrorText, Screen, Text } from '@/shared/ui';

import { postIdParamSchema } from '../api/schemas';
import { usePost } from '../hooks/use-post';
import { PostsError } from './posts-error';
import { PostsLoading } from './posts-loading';

export function PostDetailScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const id = postIdParamSchema.safeParse(useLocalSearchParams().id);
  return (
    <Screen>
      <Button
        variant="secondary"
        title={t('posts.detail.back')}
        onPress={() => router.dismissTo('/posts')}
      />
      {id.success ? (
        <PostDetail id={id.data} />
      ) : (
        <ErrorText>{t('posts.detail.notFound')}</ErrorText>
      )}
    </Screen>
  );
}

function PostDetail({ id }: { id: number }) {
  const { t } = useTranslation();
  const { data, error, isPending, isFetching, refetch } = usePost(id);

  if (isPending) return <PostsLoading />;
  if (!data) {
    if (error instanceof ApiError && error.status === 404) {
      return <ErrorText>{t('posts.detail.notFound')}</ErrorText>;
    }
    return (
      <PostsError
        message={t('posts.detail.error')}
        retrying={isFetching}
        onRetry={() => void refetch()}
      />
    );
  }
  return (
    <ScrollView className="flex-1" contentContainerClassName="gap-3">
      <Text variant="title" accessibilityRole="header">
        {data.title}
      </Text>
      <Text>{data.body}</Text>
    </ScrollView>
  );
}
