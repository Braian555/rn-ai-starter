import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { Button, ErrorText, Text, TextField } from '@/shared/ui';

import { useLogin } from '../hooks/use-login';
import { loginSchema, type LoginValues } from '../schemas';

export function LoginForm() {
  const { t } = useTranslation();
  const login = useLogin();
  const { control, handleSubmit, formState } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const errorOf = (key?: string) => (key ? t(key as 'auth.errors.generic') : undefined);

  return (
    <>
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <TextField
            ref={field.ref}
            testID="login-email"
            label={t('auth.email')}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={errorOf(fieldState.error?.message)}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <TextField
            ref={field.ref}
            testID="login-password"
            label={t('auth.password')}
            secureTextEntry
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={errorOf(fieldState.error?.message)}
          />
        )}
      />
      {login.isError ? <ErrorText>{t('auth.errors.generic')}</ErrorText> : null}
      <Button
        testID="login-submit"
        title={t('auth.submit')}
        loading={login.isPending || formState.isSubmitting}
        onPress={() => void handleSubmit((values) => login.mutate(values))()}
      />
      <Text variant="muted">{t('auth.hint')}</Text>
    </>
  );
}
