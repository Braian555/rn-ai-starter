# Security Policy

## Supported versions

Security fixes are applied to the latest release on the `main` branch.

## Reporting a vulnerability

**Please do not open a public issue for security problems.**

Use GitHub's private reporting: go to the repository's **Security** tab -> **Report a vulnerability**. Include:

- A description of the issue and its impact
- Steps to reproduce or a proof of concept
- Affected versions/files, if known

You can expect an acknowledgement within 5 business days and a status update within 14 days. We will credit reporters in the release notes unless you prefer to stay anonymous.

## Scope and guidance for users of this template

This is a starter template; apps built from it are your responsibility. Recommendations:

- Never commit secrets. `EXPO_PUBLIC_*` variables are bundled into the app and are **public**.
- Store tokens with `expo-secure-store`.
- Validate all external input with zod; use HTTPS only.
- Keep dependencies updated (Dependabot is enabled) and review `npm audit` output.
- Enable Row Level Security / security rules when connecting a backend (see the `setup-backend` skill).
- Review AI-generated code before merging; do not paste secrets into prompts.
