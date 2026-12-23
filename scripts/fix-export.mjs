// Next.js static export on Windows writes `__next.about/__PAGE__.txt`, but the browser requests
// `__next.about.__PAGE__.txt`. Copy each nested file to the flat name. Does nothing where already flat.
import { copyFile, readdir, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

async function files(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    out.push(...(e.isDirectory() ? await files(p) : [p]));
  }
  return out;
}

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === '_next') continue;
    const p = join(dir, e.name);
    if (e.name.startsWith('__next.')) {
      for (const f of await files(p)) await copyFile(f, join(dir, relative(dir, f).split(sep).join('.')));
    } else {
      await walk(p);
    }
  }
}

await stat('out');
await walk('out');
