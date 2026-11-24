import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const main = 'src/main.tsx';
const finance = 'src/admin/AdminFinanceScene.tsx';

const originalMain = fs.readFileSync(main, 'utf8');
const originalFinance = fs.readFileSync(finance, 'utf8');

try {

  fs.mkdirSync('.woodnest-backups', { recursive: true });

  fs.writeFileSync(
    '.woodnest-backups/main.before-finance.tsx',
    originalMain
  );

  fs.writeFileSync(
    '.woodnest-backups/AdminFinanceScene.before-fix.tsx',
    originalFinance
  );

  let code = originalMain;
  let scene = originalFinance;

  // Connect the existing language settings.

  scene = scene.replace(
    /import\s*\{\s*useTranslation\s*\}\s*from\s*['"]react-i18next['"];?/,
    ''
  );

  scene = scene.replace(
    'org?: OrgLike;',
    'org?: OrgLike; fa?: boolean;'
  );

  scene = scene.replace(
    'function AdminFinanceScene({ org }: Props)',
    'function AdminFinanceScene({ org, fa = false }: Props)'
  );

  scene = scene.replace(
    /const\s*\{\s*i18n\s*\}\s*=\s*useTranslation\(\);/,
    ''
  );

  scene = scene.replace(
    /const\s+fa\s*=\s*i18n\.language\s*===\s*['"]fa['"];/,
    ''
  );

  scene = scene.replace(
    /data=\{chartData\}/g,
    'data={[...chartData]}'
  );

  // Connect Finance to the sidebar.

  if (!code.includes("import AdminFinanceScene from")) {

    code =
      "import AdminFinanceScene from './admin/AdminFinanceScene';\n" +
      code;

  }

  if (!code.includes('<AdminFinanceScene')) {

    const marker = /:\s*<ExtraPages\s+key=\{page\}\s+page=\{page\}\s+fa=\{fa\}\s+theme=\{theme\}\s+toggleTheme=\{toggleTheme\}\s*\/>/;

    if (!marker.test(code)) {
      throw new Error('Finance insertion point not found.');
    }

    code = code.replace(
      marker,
      `: page === 'Finance'
        ? <AdminFinanceScene fa={fa}/>
        : <ExtraPages
            key={page}
            page={page}
            fa={fa}
            theme={theme}
            toggleTheme={toggleTheme}
          />`
    );

  }

  fs.writeFileSync(main, code, 'utf8');
  fs.writeFileSync(finance, scene, 'utf8');

  console.log('Finance connected to sidebar.');
  console.log('Language settings connected.');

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

  console.log('============================');
  console.log('FINANCE PAGE READY');
  console.log('BUILD SUCCESSFUL');
  console.log('============================');

} catch (error) {

  fs.writeFileSync(main, originalMain, 'utf8');
  fs.writeFileSync(finance, originalFinance, 'utf8');

  console.error(String(error));
  console.error('Original files restored.');

  process.exitCode = 1;

}
