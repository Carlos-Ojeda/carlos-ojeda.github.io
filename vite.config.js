import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Content Security Policy injected only into the production build.
// GitHub Pages cannot send HTTP headers, so a <meta> tag is the only option.
// The dev server needs inline scripts for HMR, so it is skipped there.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://api.emailjs.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = () => ({
  name: 'inject-security-meta',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP },
      injectTo: 'head-prepend',
    },
    {
      tag: 'meta',
      attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' },
      injectTo: 'head',
    },
  ],
});

export default defineConfig({
  plugins: [react(), securityHeaders()],
  base: '/',
  build: {
    sourcemap: false,
  },
});
