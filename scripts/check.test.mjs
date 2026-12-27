import assert from 'node:assert/strict';
import { test } from 'node:test';
import { localStorage } from './local-storage.mjs';
import worker from '../dist/server/index.js';
const origin='https://study.example';
function setup() {
 const env=localStorage();
 return (path,{user='owner',method='GET',body,headers={}}={})=>worker.fetch(new Request(origin+path,{method,body,headers:{...(user?{'oai-authenticated-user-id':user}:{}),...(method==='GET'?{}:{origin}),...headers}}),env);
}
test('loads the dashboard and checks curated syllabus and PYQ counts',async()=>{
 const api=setup();
 assert.match(await (await api('/')).text(),/UPSC 2027 Study Atlas/);
 const raw=await (await api('/seed.js')).text();
 const seed=JSON.parse(raw.slice(13,-1));
 assert.equal(seed.topics.flatMap(x=>x.micros).length,643);
 assert.equal(seed.pyq.questions.length,2060);
 assert.ok(seed.map.locations.filter(p=>p[1]==='Cities').length>=300);
 assert.equal(seed.map.cityQuiz.length,100);
 assert.ok(seed.map.locations.every(row=>typeof row[0]==="string" && row[0]));
});
test('protects records and persists separate user and project data',async()=>{
 const api=setup();
 assert.equal((await api('/api/upsc/state',{user:''})).status,401);
 const body=JSON.stringify({collection:'tasks',key:'one',value:{id:'one',title:'Read polity'}});
 const patch={method:'PATCH',body,headers:{'content-type':'application/json'}};
 assert.equal((await api('/api/upsc/state',{...patch,headers:{...patch.headers,origin:'https://other.example'}})).status,403);
 await Promise.all([api('/api/upsc/state',patch),api('/api/upsc/state',{...patch,body:body.replaceAll('one','two')})]);
 const state=await (await api('/api/upsc/state')).json();
 assert.equal(state.tasks.one.title,'Read polity');
 assert.ok(state.tasks.two);
 assert.deepEqual(await (await api('/api/rrb/state')).json(),{});
 assert.deepEqual(await (await api('/api/upsc/state',{user:'different'})).json(),{});
});
test('stores, serves, scopes and removes uploaded files',async()=>{
 const api=setup(), body='UPSC study notes';
 const uploaded=await api('/api/upsc/files',{method:'POST',body,headers:{'content-length':String(body.length),'x-file-name':'Polity%20notes.txt'}});
 assert.equal(uploaded.status,201);
 const file=await uploaded.json(),path='/api/upsc/files/'+file.id;
 const listed=await (await api('/api/upsc/files')).json();
 assert.equal(listed[0].name,'Polity notes.txt');
 assert.equal((await api(path,{user:'alternate'})).status,404);
 assert.equal((await api(path.replace('upsc','rrb'))).status,404);
 const downloaded=await api(path);
 assert.match(downloaded.headers.get('content-disposition'),/^attachment/);
 assert.equal(await downloaded.text(),body);
 assert.equal((await api(path,{method:'DELETE'})).status,200);
 assert.equal((await api(path)).status,404);
});
