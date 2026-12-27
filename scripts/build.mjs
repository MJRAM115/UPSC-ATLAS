import { readFile, writeFile, mkdir } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const parts = {};
for (const item of ['topics','library','pyq','map']) parts[item] = JSON.parse(await read('app/'+item+'.json'));
const assets = {
  '/': ['text/html; charset=utf-8', await read('app/index.html')],
  '/styles.css': ['text/css; charset=utf-8', await read('app/styles.css')],
  '/app.js': ['text/javascript; charset=utf-8', (await read('app/supplement.js'))+'\n'+(await read('app/main.js'))],
  '/seed.js': ['text/javascript; charset=utf-8', 'const SEED = '+JSON.stringify(parts)+';'],
  '/favicon.svg': ['image/svg+xml', await read('app/favicon.svg')]
};
const worker = await read('worker/router.js');
await mkdir(new URL('dist/server/', root), {recursive:true});
await mkdir(new URL('dist/.openai/', root), {recursive:true});
await writeFile(new URL('dist/server/index.js',root),worker+'\nconst assets = '+JSON.stringify(assets)+';\nexport default {fetch(request,env){return handle(request,env,assets)}};\n');
await writeFile(new URL('dist/.openai/hosting.json',root),await read('.openai/hosting.json'));
