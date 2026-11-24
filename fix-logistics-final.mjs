import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const main = 'src/main.tsx';
const logistics = 'src/admin/AdminLogistics.tsx';

const originalMain = fs.readFileSync(main, 'utf8');
const originalLogistics = fs.readFileSync(logistics, 'utf8');

try {

  fs.mkdirSync('.nexa-backups', { recursive: true });

  fs.writeFileSync(
    '.nexa-backups/main.before-logistics-fix.tsx',
    originalMain
  );

  fs.writeFileSync(
    '.nexa-backups/AdminLogistics.before-fix.tsx',
    originalLogistics
  );

  let scene = originalLogistics;
  let code = originalMain;

  // Fix TypeScript TS2322.

  scene = scene.replace(
    /function load<T>\(key:string,fallback:T\):T/,
    'function load<T>(key:string,fallback:T[]):T[]'
  );

  scene = scene.replace(
    'load<Shipment[]>',
    'load<Shipment>'
  );

  scene = scene.replace(
    'load<Driver[]>',
    'load<Driver>'
  );

  // Connect Logistics to main.tsx.

  if (!code.includes("import AdminLogistics from")) {

    code =
      "import AdminLogistics from './admin/AdminLogistics';\n"
      + code;

  }

  if (!code.includes('<AdminLogistics')) {

    const marker = /:\s*<ExtraPages\b/;

    if (!marker.test(code)) {
      throw new Error('ExtraPages connection not found.');
    }

    code = code.replace(
      marker,
      `: page === 'Logistics'
        ? <AdminLogistics fa={fa} theme={theme}/>
        : <ExtraPages`
    );

  }

  fs.writeFileSync(logistics, scene, 'utf8');
  fs.writeFileSync(main, code, 'utf8');

  console.log('TypeScript error fixed.');
  console.log('Logistics connected to sidebar.');

  const build = spawnSync(
    'npm run build',
    {
      shell: true,
      stdio: 'inherit'
    }
  );

  if (build.status !== 0) {
    throw new Error('Build failed.');
  }

  console.log('================================');
  console.log('LOGISTICS PAGE READY');
  console.log('TYPESCRIPT ERROR FIXED');
  console.log('SIDEBAR CONNECTED');
  console.log('BUILD SUCCESSFUL');
  console.log('================================');

} catch (error) {

  fs.writeFileSync(main, originalMain, 'utf8');
  fs.writeFileSync(logistics, originalLogistics, 'utf8');

  console.error(String(error));
  console.error('Original files restored.');

  process.exitCode = 1;

}
