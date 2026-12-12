# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

Report them via email to **carlosnoel_ojedaa@icloud.com**.

Include:
- Type of issue
- Steps to reproduce
- Impact assessment
- Suggested fix (if any)

## Security Best Practices

- Keep dependencies updated
- Use HTTPS in production
- Validate user inputs
- Run `npm audit` regularly

## Hardening in place

- Content Security Policy and referrer policy injected into the production build (`vite.config.js`).
- CI runs with read-only token permissions; third-party actions are pinned to commit SHAs.
- `npm audit --audit-level=high` blocks the build on known high/critical advisories.
- Dependabot watches npm packages and GitHub Actions weekly.
- The contact form uses a honeypot, input length limits and EmailJS rate limiting.
  The EmailJS public key is meant to be public; restrict allowed origins to
  `https://carlos-ojeda.github.io` in the EmailJS dashboard.
