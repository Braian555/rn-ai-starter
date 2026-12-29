import type { Translation } from './en';

export const pt: Translation = {
  common: {
    appName: 'RN AI Starter',
    loading: 'Carregando…',
    error: {
      title: 'Algo deu errado',
      body: 'Ocorreu um erro inesperado. Tente novamente.',
      retry: 'Tentar novamente',
    },
  },
  auth: {
    title: 'Bem-vindo de volta',
    subtitle: 'Entre para continuar',
    email: 'E-mail',
    password: 'Senha',
    submit: 'Entrar',
    hint: 'Demo: qualquer e-mail válido e senha com 6+ caracteres.',
    errors: {
      emailInvalid: 'Informe um e-mail válido',
      passwordShort: 'A senha deve ter ao menos 6 caracteres',
      generic: 'Não foi possível entrar. Tente novamente.',
    },
  },
  home: { title: 'Início', greeting: 'Olá, {{name}}!', body: 'Seu app começa aqui.' },
  settings: {
    title: 'Configurações',
    theme: 'Tema',
    language: 'Idioma',
    signOut: 'Sair',
    themes: { system: 'Sistema', light: 'Claro', dark: 'Escuro' },
  },
};
