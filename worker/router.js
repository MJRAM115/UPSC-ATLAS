const maxUpload = 25 * 1024 * 1024;
const collections = new Set(['topics','micros','notes','tasks','answers','mocks','questions','chains','locations','quiz','quizLog','files','prefs']);
const safeKey = /^[a-zA-Z0-9_.-]{1,128}$/;
const projectNames = new Set(['upsc','rrb']);

function json(value, status = 200) {
  return Response.json(value, {status, headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}});
}

async function loadState(env, user, project) {
  const row = await env.DB.prepare('SELECT version, payload FROM study_state WHERE user_id = ? AND project = ?').bind(user, project).first();
  return row ? {version:row.version, data:JSON.parse(row.payload)} : {version:0,data:{}};
}

async function patchState(request, env, user, project) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return json({error:'Expected a JSON change.'},415);
  const patch = await request.json();
  const {collection, key, value} = patch ?? {};
  if (!collections.has(collection) || typeof key !== 'string' || !safeKey.test(key) || ['__proto__','constructor','prototype'].includes(key) ||
      (value !== null && (!value || typeof value !== 'object' || Array.isArray(value)))) return json({error:'Invalid record.'},400);
  if (JSON.stringify(value).length > 180000) return json({error:'This entry is too large. Add lengthy materials as files.'},413);
  for (let attempt = 0; attempt < 6; attempt++) {
    const {version,data} = await loadState(env,user,project);
    data[collection] ??= {};
    if (value === null) delete data[collection][key];
    else data[collection][key] = value;
    const payload = JSON.stringify(data);
    if (new TextEncoder().encode(payload).byteLength > 1500000) return json({error:'Workspace record storage is full. Move large notes into uploaded files.'},413);
    const result = version === 0
      ? await env.DB.prepare('INSERT OR IGNORE INTO study_state (user_id, project, version, payload) VALUES (?, ?, 1, ?)').bind(user,project,payload).run()
      : await env.DB.prepare('UPDATE study_state SET version = ?, payload = ? WHERE user_id = ? AND project = ? AND version = ?').bind(version+1,payload,user,project,version).run();
    if (result.meta.changes === 1) return json({saved:true});
  }
  return json({error:'Another edit is being saved. Please retry.'},409);
}

async function fileRequest(request, env, prefix, file) {
  const {method} = request;
  if (method === 'GET' && !file) {
    let cursor;
    const files = [];
    do {
      const page = await env.BUCKET.list({prefix,limit:250,include:['customMetadata'],cursor});
      for (const item of page.objects) files.push({id:item.key.slice(prefix.length),name:item.customMetadata?.name ?? 'Study file',size:item.size,uploaded:item.uploaded});
      cursor = page.truncated ? page.cursor : undefined;
    } while (cursor);
    return json(files);
  }
  if (method === 'POST' && !file) {
    const length = Number(request.headers.get('content-length'));
    if (length > maxUpload) return json({error:'Upload limit is 25 MB per file.'},413);
    if (!request.body || !Number.isFinite(length) || length <= 0) return json({error:'Choose a nonempty file to upload.'},400);
    let name;
    try {name=decodeURIComponent(request.headers.get('x-file-name') ?? '').slice(0,220).replace(/[\u0000-\u001f\u007f]/g,'');}
    catch {return json({error:'Invalid filename.'},400);}
    if (!name) return json({error:'A filename is required.'},400);
    const id=crypto.randomUUID();
    const data=await request.arrayBuffer();
    if (data.byteLength > maxUpload) return json({error:'Upload limit is 25 MB per file.'},413);
    const entry=await env.BUCKET.put(prefix+id,data,{customMetadata:{name}});
    return json({id,name,size:entry.size,uploaded:entry.uploaded},201);
  }
  if (file && !/^[a-f0-9-]{36}$/.test(file)) return json({error:'File not found.'},404);
  if (method === 'GET' && file) {
    const item=await env.BUCKET.get(prefix+file);
    if (!item) return json({error:'File not found.'},404);
    const name=item.customMetadata?.name ?? 'Study file';
    const quoted=encodeURIComponent(name).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16));
    return new Response(item.body,{headers:{'content-type':'application/octet-stream','content-disposition':"attachment; filename*=UTF-8''"+quoted,'cache-control':'private, no-store','x-content-type-options':'nosniff'}});
  }
  if (method === 'DELETE' && file) {
    await env.BUCKET.delete(prefix+file);
    return json({deleted:true});
  }
  return json({error:'Unsupported file operation.'},405);
}

export async function handle(request,env,assets) {
  const url=new URL(request.url);
  if (!url.pathname.startsWith('/api/')) {
    const asset=Object.prototype.hasOwnProperty.call(assets,url.pathname)?assets[url.pathname]:null;
    if (!asset) return new Response('Page not found',{status:404});
    return new Response(asset[1],{headers:{
      'content-type':asset[0],'cache-control':'no-cache','x-content-type-options':'nosniff',
      'referrer-policy':'no-referrer',
      'content-security-policy':"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'; form-action 'self'"
    }});
  }
  const user=request.headers.get('oai-authenticated-user-id');
  if (!user) return json({error:'Sign in to open your private study workspace.'},401);
  if (request.method !== 'GET' && request.headers.get('origin') !== url.origin) return json({error:'Open this site directly to make changes.'},403);
  const [, , project, kind, file, ...rest]=url.pathname.split('/');
  if (!projectNames.has(project) || rest.length) return json({error:'Workspace route not found.'},404);
  try {
    if (kind === 'state' && !file) {
      if (request.method === 'GET') return json((await loadState(env,user,project)).data);
      if (request.method === 'PATCH') return await patchState(request,env,user,project);
    }
    if (kind === 'files') return await fileRequest(request,env,encodeURIComponent(user)+'/'+project+'/',file);
    return json({error:'Workspace route not found.'},404);
  } catch (error) {
    if (error instanceof SyntaxError) return json({error:'The change could not be read.'},400);
    console.error('Study workspace operation failed',kind,error?.name);
    return json({error:'Could not reach workspace storage. Please retry.'},503);
  }
}
