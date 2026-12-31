import { spawn } from 'node:child_process';
const children = [
 spawn(process.execPath, ['--watch','server/index.js'], { stdio: 'inherit' }),
 spawn(process.execPath, ['node_modules/vite/bin/vite.js','--config','client/vite.config.js'], { stdio: 'inherit' })
];
for (const sig of ['SIGINT','SIGTERM']) process.on(sig, () => { children.forEach(p => p.kill(sig)); });
for (const child of children) child.on('exit', code => { if(code) { children.forEach(p => p.kill()); process.exitCode=code; } });
