import base from '../vite.config';

// Preview-only: make the browser auth client call same-origin (/api/auth) instead of an absolute WEBAPP_URL.
const relativeAuthClient = {
  name: 'spring-relative-auth-client',
  enforce: 'pre' as const,
  transform(code: string, id: string, options?: { ssr?: boolean }) {
    if (options?.ssr) return null;
    if (!id.replace(/\\/g, '/').endsWith('packages/auth/client/index.ts')) return null;
    return { code: code.replace('`${NEXT_PUBLIC_WEBAPP_URL()}/api/auth`', "'/api/auth'"), map: null };
  },
};

export default { ...base, plugins: [relativeAuthClient, ...((base as any).plugins ?? [])] };
