import { spawn } from 'node:child_process';

// Preview-only: make the browser auth client use a relative /api/auth base so it
// calls the preview origin (and its mocks) instead of http://localhost:3000.
const env = { ...process.env, NEXT_PUBLIC_WEBAPP_URL: '' };
const port = process.env.PORT || '3100';
const child = spawn('npm', ['run', 'with:env', '--', 'react-router', 'dev', '--port', port, '--host', '127.0.0.1'], {
  stdio: 'inherit',
  env,
});
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s));
child.on('exit', (code) => process.exit(code ?? 0));
