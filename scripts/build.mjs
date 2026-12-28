import { readFile, writeFile, mkdir, readdir, copyFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const render = process.argv.includes('--render');
const parts = {};
for (const item of ['topics','library','pyq','map','materials']) {
  parts[item] = render && item === 'library' ? [] : JSON.parse(await read('app/'+item+'.json'));
}
parts.examGuides = render ? JSON.parse(await read('app/exam-guides.json')) : [];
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
  const bluebook = new URL('app/bluebook/', root);
  const bluebookOutput = new URL('bluebook/', output);
  await mkdir(bluebookOutput, {recursive:true});
  const entries = await readdir(bluebook);
  const segments = entries.filter(name => /^atlas-\d{2}\.gzpart$/.test(name)).sort();
  if (!segments.length || segments.some((name, index) => name !== 'atlas-'+String(index).padStart(2,'0')+'.gzpart')) {
    throw new Error('The Bluebook archive is incomplete.');
  }
  const packed = Buffer.concat(await Promise.all(segments.map(name => readFile(new URL(name, bluebook)))));
  await writeFile(new URL('index.html', bluebookOutput), gunzipSync(packed));
  for (const name of entries.filter(name => /\.(csv|txt)$/.test(name))) {
    await copyFile(new URL(name, bluebook), new URL(name, bluebookOutput));
  }
  let sharedEpfoImages;
  if (parts.examGuides.some(guide=>guide.sharedImages)) {
    const src=new URL('app/exam-guides/shared-epfo/',root);
    const segments=(await readdir(src)).filter(name=>/^images-\d{2}\.gzpart$/.test(name)).sort();
    if(!segments.length||segments.some((name,index)=>name!=='images-'+String(index).padStart(2,'0')+'.gzpart')) throw new Error('Incomplete shared EPFO source imagery');
    sharedEpfoImages=gunzipSync(Buffer.concat(await Promise.all(segments.map(name=>readFile(new URL(name,src)))))).toString('utf8');
  }
  for (const guide of parts.examGuides) {
    const src = new URL('app/exam-guides/'+guide.slug+'/',root);
    const out = new URL('exam-guides/'+guide.slug+'/',output);
    const segments = (await readdir(src)).filter(name => /^guide-\d{2}\.gzpart$/.test(name)).sort();
    if (segments.length !== guide.segments || segments.some((name,index)=>name !== 'guide-'+String(index).padStart(2,'0')+'.gzpart')) throw new Error('Incomplete guide: '+guide.slug);
    let bytes = gunzipSync(Buffer.concat(await Promise.all(segments.map(name=>readFile(new URL(name,src))))));
    if(guide.sharedImages) bytes=Buffer.from(bytes.toString('utf8').replace('__EPFO_SHARED_SOURCE_IMAGES__',()=>sharedEpfoImages));
    if(bytes.length!==guide.bytes || createHash('sha256').update(bytes).digest('hex')!==guide.sha256) throw new Error('Guide checksum mismatch: '+guide.slug);
    await mkdir(out,{recursive:true});
    // Some supplied guides use implicit HTML body tags. Add a dashboard return link after their stylesheet.
    let page=bytes.toString('utf8');
    if(!page.includes('href="/#upsc/guides"')) {
      const nav='<div role="navigation" aria-label="Study Atlas navigation" style="position:relative;padding:10px 16px;background:#142a44;color:#fff;font:14px/1.4 system-ui,sans-serif;border-bottom:1px solid #41627d;text-align:center"><a href="/#upsc/guides" style="color:#e8f4ff;text-decoration:underline;font-weight:600">← Back to UPSC Study Atlas · Exam guides</a></div>';
      if(!/<\/style>/i.test(page)) throw new Error('Guide navigation insertion point not found: '+guide.slug);
      page=page.replace(/<\/style>/i,match=>match+nav);
    }
    await writeFile(new URL('index.html',out),page);
  }
  process.exit(0);
}
const worker = await read('worker/router.js');
await mkdir(new URL('dist/server/', root), {recursive:true});
await mkdir(new URL('dist/.openai/', root), {recursive:true});
await writeFile(new URL('dist/server/index.js',root),worker+'\nconst assets = '+JSON.stringify(assets)+';\nexport default {fetch(request,env){return handle(request,env,assets)}};\n');
await writeFile(new URL('dist/.openai/hosting.json',root),await read('.openai/hosting.json'));
