export const en = {
  common: {
    appName: 'RN AI Starter',
    loading: 'Loading…',
    error: {
      title: 'Something went wrong',
      body: 'An unexpected error occurred. Please try again.',
      retry: 'Try again',
    },
    notFound: {
      title: 'Page not found',
      body: 'This page does not exist or has moved. Check the address, or go back to the app.',
      app: 'Go to the app',
      showcase: 'See the design system',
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
  showcase: {
    title: 'Design system',
    subtitle: 'Every shared component and color token, in the current theme.',
    theme: { title: 'Theme', useLight: 'Use light theme', useDark: 'Use dark theme' },
    colors: { title: 'Colors' },
    text: {
      title: 'Text',
      heading: 'Title text',
      body: 'Body text',
      muted: 'Muted text',
      danger: 'Danger text',
    },
    button: {
      title: 'Button',
      primary: 'Primary',
      secondary: 'Secondary',
      disabled: 'Disabled',
      loading: 'Loading',
    },
    textField: {
      title: 'Text field',
      label: 'Name',
      placeholder: 'Type your name',
      invalidLabel: 'Name with an error',
      error: 'Enter your name',
    },
    card: { title: 'Card', heading: 'Card title', body: 'Groups related content.' },
  },
};

export type Translation = typeof en;
