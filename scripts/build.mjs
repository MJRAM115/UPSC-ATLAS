import { readFile, writeFile, mkdir } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const render = process.argv.includes('--render');
const parts = {};
for (const item of ['topics','library','pyq','map','materials']) {
  parts[item] = render && item === 'library' ? [] : JSON.parse(await read('app/'+item+'.json'));
}
const assets = {
  '/': ['text/html; charset=utf-8', await read('app/index.html')],
  '/styles.css': ['text/css; charset=utf-8', await read('app/styles.css')],
  '/app.js': ['text/javascript; charset=utf-8', (await read('app/supplement.js'))+'\n'+(await read('app/main.js'))+'\n'+(await read('app/materials-view.js'))],
  '/seed.js': ['text/javascript; charset=utf-8', 'const SEED = '+JSON.stringify(parts)+';'],
  '/favicon.svg': ['image/svg+xml', await read('app/favicon.svg')]
};
if (render) {
  const output = new URL('dist/render/', root);
  await mkdir(output, {recursive:true});
  assets['/'][1] = assets['/'][1].replace(
    '<meta name="description" content="Your private workspace for UPSC Civil Services Examination 2027 preparation.">',
    '<meta name="description" content="An interactive study atlas for UPSC Civil Services Examination 2027.">\n<meta name="referrer" content="no-referrer">\n<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; img-src \'self\' data:; style-src \'self\' \'unsafe-inline\'; object-src \'none\'; base-uri \'self\'; form-action \'self\'">'
  );
  assets['/app.js'][1] = (await read('app/browser-storage.js'))+'\n'+assets['/app.js'][1];
  for (const [route, [, body]] of Object.entries(assets)) {
    await writeFile(new URL(route === '/' ? 'index.html' : route.slice(1), output), body);
  }
  process.exit(0);
}
const worker = await read('worker/router.js');
await mkdir(new URL('dist/server/', root), {recursive:true});
await mkdir(new URL('dist/.openai/', root), {recursive:true});
await writeFile(new URL('dist/server/index.js',root),worker+'\nconst assets = '+JSON.stringify(assets)+';\nexport default {fetch(request,env){return handle(request,env,assets)}};\n');
await writeFile(new URL('dist/.openai/hosting.json',root),await read('.openai/hosting.json'));
