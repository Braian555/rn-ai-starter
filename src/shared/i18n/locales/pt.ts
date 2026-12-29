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
    notFound: {
      title: 'Página não encontrada',
      body: 'Esta página não existe ou mudou de lugar. Confira o endereço ou volte para o app.',
      app: 'Ir para o app',
      showcase: 'Ver o design system',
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
  posts: {
    title: 'Posts',
    empty: 'Nenhum post ainda.',
    error: 'Não foi possível carregar os posts. Verifique sua conexão e tente novamente.',
    detail: {
      back: 'Voltar para os posts',
      notFound: 'Este post não existe.',
      error: 'Não foi possível carregar este post. Verifique sua conexão e tente novamente.',
    },
  },
  settings: {
    title: 'Configurações',
    theme: 'Tema',
    language: 'Idioma',
    signOut: 'Sair',
    themes: { system: 'Sistema', light: 'Claro', dark: 'Escuro' },
  },
  showcase: {
    title: 'Design system',
    subtitle: 'Todos os componentes compartilhados e tokens de cor, no tema atual.',
    theme: { title: 'Tema', useLight: 'Usar tema claro', useDark: 'Usar tema escuro' },
    colors: { title: 'Cores' },
    text: {
      title: 'Texto',
      heading: 'Texto de título',
      body: 'Texto de corpo',
      muted: 'Texto secundário',
      danger: 'Texto de erro',
    },
    button: {
      title: 'Botão',
      primary: 'Primário',
      secondary: 'Secundário',
      disabled: 'Desabilitado',
      loading: 'Carregando',
    },
    textField: {
      title: 'Campo de texto',
      label: 'Nome',
      placeholder: 'Digite seu nome',
      invalidLabel: 'Nome com erro',
      error: 'Informe seu nome',
    },
    card: { title: 'Card', heading: 'Título do card', body: 'Agrupa conteúdo relacionado.' },
  },
};
