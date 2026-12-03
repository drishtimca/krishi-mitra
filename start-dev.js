const { spawn } = require('child_process');
const path = require('path');

const run = (name, command, cwd) => {
  const proc = spawn(command, {
    cwd: path.join(__dirname, cwd),
    stdio: 'inherit',
    shell: true,
  });
  proc.on('exit', (code) => {
    if (code !== null && code !== 0) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });
  return proc;
};

console.log('Starting Farmer Friend (Backend + Frontend)...');
const backend = run('backend', 'node server.js', 'backend');
const frontend = run('frontend', 'npm.cmd run dev', 'frontend');

const shutdown = () => {
  backend.kill();
  frontend.kill();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
