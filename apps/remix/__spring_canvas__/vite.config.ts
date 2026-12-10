import base from '../vite.config';

// Preview-only shims (product source untouched):
// 1. the browser auth client talks to same-origin /api/auth instead of an absolute WEBAPP_URL;
// 2. the client-side background session refresh is skipped, the server-rendered session is kept.
const previewShims = {
  name: 'spring-preview-shims',
  enforce: 'pre' as const,
  transform(code: string, id: string, options?: { ssr?: boolean }) {
    if (options?.ssr) return null;
    const file = id.replace(/\\/g, '/').split('?')[0];
    if (file.endsWith('packages/auth/client/index.ts')) {
      return { code: code.replace('`${NEXT_PUBLIC_WEBAPP_URL()}/api/auth`', "'/api/auth'"), map: null };
    }
    if (file.endsWith('packages/lib/client-only/providers/session.tsx')) {
      return { code: code.split('void refreshSession();').join('/* preview: refresh skipped */'), map: null };
    }
    return null;
  },
};

export default { ...base, root: process.cwd(), plugins: [previewShims, ...((base as any).plugins ?? [])] };
