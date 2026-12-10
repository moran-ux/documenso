import { spawn } from 'node:child_process';

// Preview-only: use the shim vite config (auth client -> same-origin /api/auth).
const port = process.env.PORT || '3100';
const child = spawn('npm', ['run', 'with:env', '--', 'react-router', 'dev', '.', '--config', '__spring_canvas__/vite.config.ts', '--port', port, '--host', '127.0.0.1'], {
  stdio: 'inherit',
  env: process.env,
});
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s));
child.on('exit', (code) => process.exit(code ?? 0));
