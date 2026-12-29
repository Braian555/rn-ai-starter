import { useAuthStore } from '@/features/auth';
import { NotFoundScreen } from '@/shared/ui';

export default function NotFoundRoute() {
  const isAuthenticated = useAuthStore((s) => s.status === 'authenticated');
  return <NotFoundScreen homeHref={isAuthenticated ? '/' : '/login'} />;
}
