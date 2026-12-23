import { cp, lstat, mkdtemp, readFile, rename, rm, stat } from 'node:fs/promises';
import path from 'node:path';

const candidates = ['.output/chrome-mv3', '.output/chrome-mv3-dev'];
const dest = path.resolve('unpacked');

let source = null;
for (const candidate of candidates) {
  try {
    await stat(path.resolve(candidate, 'manifest.json'));
    source = path.resolve(candidate);
    break;
  } catch {
    // Try the next build.
  }
}

if (!source) {
  console.error(
    'No build found. Run `npm run build` (production) or `npm run dev` (development) first.',
  );
  process.exit(1);
}

const staging = await mkdtemp(path.resolve('.output/unpacked-'));
try {
  await cp(source, staging, { recursive: true });
  const manifest = JSON.parse(await readFile(path.join(staging, 'manifest.json'), 'utf8'));
  const { version } = JSON.parse(await readFile('package.json', 'utf8'));
  if (manifest.manifest_version !== 3 || manifest.version !== version) {
    throw new Error('Expected Chrome MV3 version ' + version + '. Run npm run build.');
  }
  const entries = [
    manifest.background?.service_worker,
    manifest.action?.default_popup,
    manifest.options_ui?.page,
    ...manifest.content_scripts.flatMap((script) => script.js),
  ];
  if (entries.length < 4) throw new Error('Missing content script. Run npm run build.');
  for (const entry of entries) {
    if (!entry || path.isAbsolute(entry) || entry.split(/[\\/]/).includes('..')) {
      throw new Error('Invalid extension entry point. Run npm run build.');
    }
    const file = await lstat(path.join(staging, entry)).catch(() => null);
    if (!file?.isFile() || !file.size) {
      throw new Error('Missing or empty ' + entry + '. Run npm run build.');
    }
  }
  await rm(dest, { recursive: true, force: true });
  await rename(staging, dest);
} finally {
  await rm(staging, { recursive: true, force: true });
}
console.log(`Copied ${path.relative(process.cwd(), source)} -> unpacked/`);
console.log('Load the `unpacked` folder in chrome://extensions (Developer mode).');
