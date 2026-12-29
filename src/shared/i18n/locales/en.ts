export const en = {
  common: {
    appName: 'RN AI Starter',
    loading: 'Loading…',
    error: {
      title: 'Something went wrong',
      body: 'An unexpected error occurred. Please try again.',
      retry: 'Try again',
    },
  },
  auth: {
    title: 'Welcome back',
    subtitle: 'Sign in to continue',
    email: 'Email',
    password: 'Password',
    submit: 'Sign in',
    hint: 'Demo: any valid email and a password with 6+ characters.',
    errors: {
      emailInvalid: 'Enter a valid email',
      passwordShort: 'Password must be at least 6 characters',
      generic: 'Could not sign in. Try again.',
    },
  },
  home: { title: 'Home', greeting: 'Hello, {{name}}!', body: 'Your app starts here.' },
  posts: {
    title: 'Posts',
    empty: 'No posts yet.',
    error: 'Could not load the posts. Check your connection and try again.',
    detail: {
      back: 'Back to posts',
      notFound: 'This post does not exist.',
      error: 'Could not load this post. Check your connection and try again.',
    },
  },
  settings: {
    title: 'Settings',
    theme: 'Theme',
    language: 'Language',
    signOut: 'Sign out',
    themes: { system: 'System', light: 'Light', dark: 'Dark' },
  },
};

export type Translation = typeof en;
