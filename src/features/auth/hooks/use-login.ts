import { useMutation } from '@tanstack/react-query';

import { login } from '../api/auth-api';
import { useAuthStore } from '../store/auth-store';

export function useLogin() {
  const signIn = useAuthStore((s) => s.signIn);
  return useMutation({ mutationFn: login, onSuccess: signIn });
}
