import { useEffect } from 'react';
import { AccessibilityInfo } from 'react-native';

import { Text } from './text';

type ErrorTextProps = { children: string; id?: string };

/**
 * Error message that screen readers announce when it appears or changes: through
 * `AccessibilityInfo` on iOS and Android, and through the `alert` role on web.
 */
export function ErrorText({ children, id }: ErrorTextProps) {
  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(children);
  }, [children]);

  return (
    <Text id={id} variant="muted" tone="danger" accessibilityRole="alert">
      {children}
    </Text>
  );
}
