import {spawn} from 'node:child_process';
const children=[spawn(process.execPath,['--experimental-strip-types','server.ts'],{stdio:'inherit'}),spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1'],{stdio:'inherit'})];function stop(){children.forEach(c=>c.kill());}process.on('SIGINT',stop);process.on('SIGTERM',stop);children.forEach(c=>c.on('exit',()=>stop()));
