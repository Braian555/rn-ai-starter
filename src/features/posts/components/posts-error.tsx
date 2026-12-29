import { useTranslation } from 'react-i18next';

import { Button, ErrorText } from '@/shared/ui';

type PostsErrorProps = { message: string; retrying: boolean; onRetry: () => void };

export function PostsError({ message, retrying, onRetry }: PostsErrorProps) {
  const { t } = useTranslation();
  return (
    <>
      <ErrorText>{message}</ErrorText>
      <Button title={t('common.error.retry')} loading={retrying} onPress={onRetry} />
    </>
  );
}
