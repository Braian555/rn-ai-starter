import { Link, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { Button } from './button';
import { Screen } from './screen';
import { Text } from './text';

type NotFoundScreenProps = {
  /** Must be reachable in the current session: a link to a guarded route does nothing. */
  homeHref: Href;
};

/** Shown for URLs that match no route. */
export function NotFoundScreen({ homeHref }: NotFoundScreenProps) {
  const { t } = useTranslation();
  return (
    <Screen className="justify-center">
      <Text variant="title" accessibilityRole="header">
        {t('common.notFound.title')}
      </Text>
      <Text variant="muted">{t('common.notFound.body')}</Text>
      <Link href={homeHref} replace asChild>
        <Button accessibilityRole="link" title={t('common.notFound.app')} />
      </Link>
      <Link href="/showcase" replace asChild>
        <Button
          accessibilityRole="link"
          variant="secondary"
          title={t('common.notFound.showcase')}
        />
      </Link>
    </Screen>
  );
}
