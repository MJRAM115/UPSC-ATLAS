const $ = (id) => document.getElementById(id);
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const norm = (value) => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const includes = (query,...parts) => !query || norm(parts.flat(Infinity).join(' ')).includes(norm(query));
const safeUrl = (value) => { try {const url=new URL(value); return ['https:','http:'].includes(url.protocol)?url.href:'';} catch {return '';} };
const id = () => crypto.randomUUID();
const today = () => new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dateOf = (s) => new Date(s+'T12:00:00+05:30');
const dateLabel = (s, options={day:'numeric',month:'short'}) => s && Number.isFinite(+dateOf(s)) ? Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',...options}).format(dateOf(s)) : '';
function shiftDate(s, amount) {const d=dateOf(s);d.setUTCDate(d.getUTCDate()+amount);return d.toISOString().slice(0,10);}
const pct = (numerator,denominator) => denominator ? Math.round(100*numerator/denominator) : 0;
const size = (bytes) => bytes==null ? '' : bytes>=1048576 ? (bytes/1048576).toFixed(1)+' MB' : Math.max(1,Math.round(bytes/1024))+' KB';
const paths = {
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
 home:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 book:'<path d="M4 5a3 3 0 0 1 3-3h13v18H7a3 3 0 0 1 0-6h13M4 5v12M8 6h8M8 9h7"/>',
 notes:'<path d="M6 3h9l5 5v13H6zM14 3v6h6M9 13h8M9 17h6"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4m8-4v4M3 10h18m-12 5h2m3 0h2"/>',
 pen:'<path d="m13 6 5 5m-13 8 1-5L16 4a2 2 0 0 1 3 3L9 18zM4 21h16"/>',
 test:'<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2m-6 6h6m-6 4h6"/>',
 question:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.5 2.6c-1.2.8-1.5 1.1-1.5 2.4m0 3h.01"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 8h14M5 16h14"/>',
 chart:'<path d="M4 4v16h17m-12-4v-4m5 4V8m5 8V5"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 news:'<path d="M4 5h16v14H6a2 2 0 0 1-2-2zm4 4h4v4H8zm7 0h2m-2 4h2M8 16h9"/>',
 search:'<circle cx="10.8" cy="10.8" r="5.8"/><path d="m15 15 4 4"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 check:'<path d="m5 12 4 4 10-9"/>',
 cloud:'<path d="M7 18a4 4 0 1 1 .6-8A5 5 0 0 1 17 9a4.5 4.5 0 0 1-1 9h-1m-6-2 2 2 4-4"/>',
 cross:'<path d="m6 6 12 12M6 18 18 6"/>',
 chevron:'<path d="m9 5 6 7-6 7"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 switch:'<path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4"/>',
 train:'<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 10h12M9 17l-3 4m9-4 3 4M9 14h.01m6 0h.01"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 upload:'<path d="M12 16V4m-4 4 4-4 4 4M4 15v5h16v-5"/>',
 download:'<path d="M12 4v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
 link:'<path d="m9 15 6-6m-8 8-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m4 4a3 3 0 0 0 4 0l4-4a3 3 0 0 0-4-4l-1 1"/>',
 pin:'<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 trash:'<path d="M4 7h16m-10 0V4h4v3m3 0-1 13H8L7 7m4 4v5m2-5v5"/>',
 eye:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2"/>'
};
function icon(name) {return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]??'')+'</svg>';}
const e = escapeHtml;
const upscPapers = ['Prelims GS I','CSAT','Mains GS I','Mains GS II','Mains GS III','Mains GS IV','Anthropology I','Anthropology II','Essay','Current affairs'];
const rrbPapers = ['RRB NTPC Graduate'];
const dashboardPapers = [['Prelims GS I',['Prelims GS I','CSAT']],['Mains GS I',['Mains GS I']],['Mains GS II',['Mains GS II']],['Mains GS III',['Mains GS III']],['Mains GS IV',['Mains GS IV']],['Anthropology',['Anthropology I','Anthropology II']],['Essay',['Essay']],['Current affairs',['Current affairs']]];
const paperColors = ['#2d66d4','#477dd3','#149689','#4b83d1','#7966d0','#ab6f20','#8554b8','#27927e'];
const categories = ['All','Countries','Cities','Rivers','Mountains','Strategic locations','Organisations'];
const nav = [
 ['Workspace',[['overview','Overview','home'],['syllabus','Master syllabus','book'],['notes','Notes & files','folder'],['revision','Revision','layers'],['current','Current affairs','news'],['materials','Study materials','layers'],...(SEED.examGuides?.length?[['guides','Exam guides','book']]:[])]],
 ['Practice',[['planner','Study planner','calendar'],['answers','Answer writing','pen'],['mocks','Mock tests','test'],['pyq','PYQ analysis','question'],['atlas','Map atlas','globe']]],
 ['Review',[['progress','Progress','chart']]]
];
const pageNames = Object.fromEntries(nav.flatMap(([,links])=>links.map(([key,label])=>[key,label])));
const rrbNav = new Set(['overview','syllabus','notes','revision','planner','mocks','pyq','progress']);
const allGroups = [...SEED.topics,...supplementalTopics];
const baseMicros = Object.fromEntries(allGroups.flatMap(g=>g.micros.map(m=>[m.id,{...m,group:g.id}])));
const library = SEED.library;
const browserStorage = globalThis.studyAtlasStorage;
const basePlaces = [...SEED.map.locations,...extraPlaces].map(([title,category,region,lat,lon,body],i)=>({id:'place-'+i,title,category,region,lat,lon,body}));
const placeById = Object.fromEntries(basePlaces.map(x=>[x.id,x]));
const questionById = Object.fromEntries(SEED.pyq.questions.map(x=>[x.id,x]));
const chainById = Object.fromEntries(SEED.pyq.chains.map(x=>[x.id,x]));
const quizSeed=[...starterQuiz,...SEED.map.cityQuiz];
const quizById = Object.fromEntries(quizSeed.map(x=>[x.id,x]));
const groupById = Object.fromEntries(allGroups.map(g=>[g.id,g]));
const state = {upsc:{},rrb:{}};
const fileState = {upsc:[],rrb:[]};
let project='upsc', view='overview', filters={}, selectedQuiz=null, quizSelection=null, selectedPlace=null;
let toastTimer, loaded=false, saveError='', loadError='', filesError='';
const pending=[];
let sending=false;
const expanded=new Set();
const records = (collection) => state[project][collection] ?? {};
const papers = () => project==='upsc' ? upscPapers : rrbPapers;
const active = (list) => list.filter(x=>!x.hidden);
function mergedList(collection, base) {
 const entries=records(collection);
 return [...base.map(x=>({...x,...entries[x.id]})),...Object.values(entries).filter(x=>!base.some(b=>b.id===x.id))].filter(x=>!x.hidden);
}
function groups() {
 const custom=records('micros');
 const newForGroup=new Map();
 for (const row of Object.values(custom)) {
   if (!baseMicros[row.id] || row.group!==baseMicros[row.id].group) {
     if (!newForGroup.has(row.group)) newForGroup.set(row.group,[]);
     newForGroup.get(row.group).push(row);
   }
 }
 const top=records('topics');
 const base=allGroups.filter(g=>project==='rrb'?g.id.startsWith('rrb-'):!g.id.startsWith('rrb-'));
 function groupRows(g) {
   return [...g.micros.filter(m=>!custom[m.id]?.group || custom[m.id].group===g.id).map(m=>({...m,group:g.id,...custom[m.id]})),...(newForGroup.get(g.id)??[])].filter(m=>!m.hidden);
 }
 return active([...base.map(g=>({...g,...top[g.id],micros:groupRows(g)})),...Object.values(top).filter(g=>!groupById[g.id]).map(g=>({...g,micros:groupRows({...g,micros:[]})}))]);
}
const listRecords = (type) => active(Object.values(records(type))).sort((a,b)=>(b.date??'').localeCompare(a.date??'') || (b.updated??'').localeCompare(a.updated??''));
const microList = () => groups().flatMap(g=>g.micros);
const noteList = () => listRecords('notes');
const atlasPlaces = () => mergedList('locations',basePlaces);
const quizItems = () => mergedList('quiz',quizSeed);
const topicName = (key) => key ? (records('topics')[key]?.title??groupById[key]?.title??records('micros')[key]?.title??baseMicros[key]?.title??'') : '';
const statusNames = {'not-started':'Not started','in-progress':'In progress',done:'Complete'};
const statusTag = (status) => '<span class="tag '+(status==='done'?'done':status==='in-progress'?'progress':'muted')+'">'+e(statusNames[status]??statusNames['not-started'])+'</span>';
const tag = (text,tone='') => '<span class="tag '+tone+'">'+e(text)+'</span>';
const overviewTitle = () => project==='upsc'?'UPSC 2027':'RRB Graduate';
const attrs = (action, key, sub) => ' data-action="'+e(action)+'"'+(key!=null?' data-key="'+e(key)+'"':'')+(sub!=null?' data-sub="'+e(sub)+'"':'');
const btn = (label,action,key,{cls='',glyph='',sub=null}={}) => '<button type="button" class="btn '+cls+'"'+attrs(action,key,sub)+'>'+(glyph?icon(glyph):'')+e(label)+'</button>';
const ibtn = (label,glyph,action,key,sub) => '<button type="button" class="icon-button" aria-label="'+e(label)+'" title="'+e(label)+'"'+attrs(action,key,sub)+'>'+icon(glyph)+'</button>';
const linkButton = (label,action,key,sub) => '<button type="button" class="linklike"'+attrs(action,key,sub)+'>'+e(label)+'</button>';
const textField = (name,placeholder,value) => '<input type="search" class="field" data-filter="'+e(name)+'" aria-label="'+e(placeholder)+'" placeholder="'+e(placeholder)+'" value="'+e(value??'')+'">';
const filterSelect = (name,label,options,value) => '<select class="field" data-filter="'+e(name)+'" aria-label="'+e(label)+'">'+options.map(x=>{const [val,text]=Array.isArray(x)?x:[x,x];return '<option value="'+e(val)+'"'+(String(value??'')===String(val)?' selected':'')+'>'+e(text)+'</option>';}).join('')+'</select>';
const pageHead = (title,description,action='') => '<div class="page-heading"><div><h1>'+e(title)+'</h1><p>'+e(description)+'</p></div>'+action+'</div>';
const panelHead = (title,description,action='') => '<div class="panel-head"><div><h2>'+e(title)+'</h2>'+(description?'<p>'+e(description)+'</p>':'')+'</div>'+action+'</div>';
const empty = (title,detail,action='',glyph='folder') => '<div class="empty soft-empty"><span class="empty-icon">'+icon(glyph)+'</span><strong>'+e(title)+'</strong>'+e(detail)+(action?'<br>'+action:'')+'</div>';
const tabstrip = (items,selected,filter) => '<div class="tabs" aria-label="View options">'+items.map(([key,label])=>'<button type="button" class="tab'+(selected===key?' active':'')+'" aria-pressed="'+(selected===key)+'"'+attrs('filter',key,filter)+'>'+e(label)+'</button>').join('')+'</div>';
const pageControls = (num,max) => max>1 ? '<div class="pagination">'+(num>0?btn('Previous','page',num-1,{cls:'small'}):'')+'<span>Page '+(num+1)+' of '+max+'</span>'+(num<max-1?btn('Next','page',num+1,{cls:'small'}):'')+'</div>' : '';
const ruleBar = (value,tone='') => '<div class="bar" aria-label="'+value+' percent complete"'+(tone?' style="--tone:'+tone+'"':'')+'><span style="width:'+value+'%"></span></div>';
function paged(items,limit) {
 const count=Math.max(1,Math.ceil(items.length/limit));
 const index=Math.min(count-1,Math.max(0,Number(filters.page)||0));
 return {items:items.slice(index*limit,(index+1)*limit),controls:pageControls(index,count)};
}
function showToast(message) {
 $('toast').textContent=message;
 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>{$('toast').textContent='';},4100);
}
async function api(path,options={},p=project) {
 if (browserStorage) return browserStorage.request(path,options,p);
 const response=await fetch('/api/'+p+'/'+path,options);
 if (!response.ok) {
   const result=await response.json().catch(()=>({}));
   throw new Error(result.error??'The request could not be completed.');
 }
 return response.json();
}
async function fetchWorkspace() {
 const p=project;
 loaded=false; loadError=''; filesError='';
 let [stored, files]=await Promise.allSettled([api('state',{},p),api('files',{},p)]);
 if (p!==project) return;
 if (stored.status==='fulfilled') {
   state[p]=stored.value;
   for (const item of pending.filter(x=>x.project===p)) applyChange(item);
   loaded=true;
 } else loadError=stored.reason.message;
 if (files.status==='fulfilled') fileState[p]=files.value;
 else filesError=files.reason.message;
 render();
}
function applyChange({project:p,collection,key,value}) {
 state[p][collection]??={};
 if (value===null) delete state[p][collection][key];
 else state[p][collection][key]=value;
}
function save(collection,key,value,message='Saved') {
 if (!loaded) {showToast(loadError||'Workspace is still opening.'); return false;}
 const change={project,collection,key,value};
 applyChange(change);
 pending.push(change);
 render();
 if (message) showToast(message);
 void flush();
 return true;
}
async function flush() {
 if (sending || !pending.length) return;
 saveError=''; sending=true; syncIndicator();
 try {
   while (pending.length) {
     const item=pending[0];
     await api('state',{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({collection:item.collection,key:item.key,value:item.value})},item.project);
     pending.shift();
   }
 } catch (error) { saveError=error.message; showToast('Save pending. '+saveError); }
 finally {sending=false;syncIndicator();}
}
function syncIndicator() {
 $('sync').innerHTML=saveError ? '<button type="button"'+attrs('retry-save')+'>Retry save</button>' : loadError ? 'Storage unavailable' : loaded ? icon(sending||pending.length?'clock':'cloud')+'<span>'+(sending||pending.length?'Saving…':browserStorage?'Saved in this browser':'Private workspace')+'</span>' : 'Opening…';
}
function navTo(next,p=project,config={}) {
 if (p==='rrb'&&!rrbNav.has(next)) next='overview';
 if (!(next in pageNames)) next='overview';
 const changed=p!==project;
 project=p;view=next;filters=config;expanded.clear();selectedPlace=null;selectedQuiz=null;quizSelection=null;
 const hash='#'+project+'/'+view;
 if (location.hash!==hash) history.pushState(null,'',hash);
 $('sidebar').classList.remove('open');$('menu').setAttribute('aria-expanded','false');
 if (changed) {loaded=false;void fetchWorkspace();}
 render();
 window.scrollTo({top:0});
}
function fromHash() {
 const [p,v]=location.hash.slice(1).split('/');
 const nextProject=p==='rrb'?'rrb':'upsc';
 const nextView=v in pageNames&&(nextProject==='upsc'||rrbNav.has(v))?v:'overview';
 return [nextProject,nextView];
}
function renderNav() {
 $('sidebar').innerHTML='<button type="button" class="brand"'+attrs('nav','overview')+'><span class="brand-icon">'+icon(project==='upsc'?'compass':'train')+'</span><span><strong>'+e(overviewTitle())+'</strong><small>'+e(project==='upsc'?'Study Atlas':'NTPC study tracker')+'</small></span></button><nav>'+nav.map(([heading,entries])=>'<div class="nav-label">'+heading+'</div>'+entries.filter(([k])=>project==='upsc'||rrbNav.has(k)).map(([key,label,glyph])=>'<button type="button" class="nav-link'+(view===key?' active':'')+'"'+(view===key?' aria-current="page"':'')+attrs('nav',key)+'>'+icon(glyph)+e(project==='rrb'&&key==='syllabus'?'Syllabus':label)+'</button>').join('')).join('')+'</nav><div class="nav-bottom"><div class="nav-label">Switch workspace</div><button type="button" class="project-button"'+attrs('project',project==='upsc'?'rrb':'upsc')+'><span class="project-symbol">'+icon(project==='upsc'?'train':'compass')+'</span><span><strong>'+e(project==='upsc'?'RRB Graduate':'UPSC 2027')+'</strong><small>'+e(project==='upsc'?'Separate workspace':'Primary workspace')+'</small></span>'+icon('switch')+'</button><div class="profile"><span class="avatar">'+(browserStorage?'SA':'MJR')+'</span><span>'+(browserStorage?'Study Atlas<small>Records saved in this browser</small>':'Janaki Ram<small>Personal study space</small>')+'</span></div></div>';
 $('breadcrumb').innerHTML='<span>'+e(overviewTitle())+' &nbsp;/&nbsp; </span><b>'+e(pageNames[view])+'</b>';
}
function stats() {
 const micros=microList().filter(m=>m.papers?.length);
 const done=micros.filter(m=>m.status==='done').length;
 const notes=noteList(),due=notes.filter(n=>n.due&&n.due<=today()).length;
 const answers=listRecords('answers'),mocks=listRecords('mocks'),tasks=listRecords('tasks');
 return {micros,done,notes,due,answers,mocks,tasks};
}
let heroShapes;
function heroMap() {
 heroShapes??=SEED.map.paths.filter(([n])=>n!=='Antarctica').map(([,d])=>'<path d="'+d+'"/>').join('');
 return '<svg class="hero-map" viewBox="78 7 280 134" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="#9cc5fd" stroke-width=".26" opacity=".36">'+[50,80,110,140,170,200,230,260,290,320,350].map(x=>'<path d="M'+x+' 0v170"/>').join('')+[15,30,45,60,75,90,105,120,135].map(y=>'<path d="M55 '+y+'h305"/>').join('')+'</g><g fill="#8bbcf044" stroke="#a7d3ff" stroke-width=".31" opacity=".86">'+heroShapes+'</g><g fill="none" stroke="#c1ddff" opacity=".49" stroke-width=".45"><circle cx="252" cy="64" r="29"/><circle cx="252" cy="64" r="45"/><circle cx="252" cy="64" r="59" stroke-dasharray="1.8 2.7"/><path d="M252 9v111m-56-56h111M196 52Q226 30 252 64T312 50" stroke-dasharray="2 2"/></g><g fill="#ebf7ff"><circle cx="252" cy="64" r="2"/><circle cx="196" cy="52" r="1.5"/><circle cx="312" cy="50" r="1.5"/></g><g stroke="#cae7ff" stroke-width=".45" fill="none"><circle cx="328" cy="103" r="8"/><path d="m328 97 2 6-2 6-2-6zm-5 6h10"/></g></svg>';
}
function metric(label,value,detail,glyph,tone,target) {
 return '<button class="metric" type="button"'+attrs('nav',target)+'><span class="metric-head"><span class="metric-label">'+e(label)+'</span><span class="metric-icon '+tone+'">'+icon(glyph)+'</span></span><strong>'+e(value)+'</strong><small>'+e(detail)+'</small></button>';
}
function paperRows(s,all=false) {
 const list=project==='rrb'?[['RRB NTPC Graduate',rrbPapers]]:all?upscPapers.map(x=>[x,[x]]):dashboardPapers;
 return list.map(([label,set],index)=>{
   const group=s.micros.filter(m=>m.papers.some(p=>set.includes(p)));
   const done=group.filter(x=>x.status==='done').length;
   const percent=pct(done,group.length);
   return '<button type="button" class="paper-row"'+attrs('open-paper',set.join('|'))+' style="--tone:'+paperColors[index%paperColors.length]+'" title="'+done+' of '+group.length+' microtopics complete"><span class="paper-name"><span class="paper-dot"></span>'+e(label)+(label==='Prelims GS I'&&!all?' & CSAT':'')+'</span>'+ruleBar(percent)+'<span class="paper-val">'+percent+'%</span></button>';
 }).join('');
}
const taskMark = (task) => '<button type="button" class="check" aria-pressed="'+Boolean(task.done)+'" aria-label="'+(task.done?'Reopen task':'Complete task')+'"'+attrs('toggle-task',task.id)+'>'+(task.done?icon('check'):'')+'</button>';
function taskRow(task) {
 return '<div class="listline"><div class="line-main">'+taskMark(task)+'<div><strong>'+e(task.title)+'</strong><small>'+e([task.paper,task.minutes?task.minutes+' min':'',topicName(task.topic)].filter(Boolean).join(' · ')||'Study session')+'</small></div></div>'+ibtn('Edit study task','pen','edit','tasks',task.id)+'</div>';
}
function overview() {
 const s=stats(), day=today(), plan=s.tasks.filter(x=>x.date===day), upcoming=s.notes.filter(n=>n.due&&n.due<=day).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,3);
 const primary=project==='upsc';
 return pageHead('Preparation overview',primary?'Your study plan, syllabus and practice in one place.':'Your RRB NTPC Graduate study plan and practice.', '<span class="date-label">'+icon('calendar')+e(dateLabel(day,{weekday:'short',day:'numeric',month:'short',year:'numeric'}))+'</span>')+
 '<section class="hero">'+(primary?heroMap():'<svg class="hero-map" viewBox="0 0 300 130" aria-hidden="true"><g fill="none" stroke="#8db9f4" opacity=".52"><circle cx="220" cy="65" r="36"/><circle cx="220" cy="65" r="52" stroke-dasharray="3 5"/><path d="M207 51h26v32h-26zm0 14h26m-20 17-7 10m22-10 7 10M168 65h-40m144 0h25"/></g></svg>')+
 '<div class="hero-text"><div class="hero-tag">'+(primary?'Civil Services Examination 2027':'RRB NTPC Graduate')+'</div><h2>'+ (primary?'UPSC 2027 Study Atlas':'RRB Study Workspace') +'</h2><p>'+(primary?'Plan your day, connect topics across papers and keep your revision on track.':'Track mathematics, reasoning and general awareness for CBT 1 and CBT 2.')+'</p><div class="hero-links">'+btn('Open study planner','nav','planner',{glyph:'calendar'})+btn(primary?'Explore syllabus':'View syllabus','nav','syllabus',{glyph:'book',cls:'hero-alt'})+'</div></div></section>'+
 (primary&&browserStorage?bluebookPanel()+examGuidesPanel():'')+
 '<section class="metrics-grid" aria-label="Study metrics">'+metric('Syllabus completion',pct(s.done,s.micros.length)+'%',s.done+' of '+s.micros.length+' microtopics','target','','syllabus')+metric('Revision due',s.due,s.notes.length+' notes in your workspace','layers','teal','revision')+
 (primary?metric('Answers written',s.answers.filter(a=>a.body?.trim()).length,s.answers.length+' practice entries','pen','purple','answers'):metric('Study tasks',s.tasks.filter(t=>t.done).length,s.tasks.length+' planned sessions','calendar','purple','planner'))+
 metric('Mocks logged',s.mocks.length,s.mocks.length?'View scores and error logs':'Start with your first mock','test','amber','mocks')+'</section>'+
 '<div class="dash-grid"><section class="panel">'+panelHead('Syllabus progress','Completion by paper',btn('View syllabus','nav','syllabus',{cls:'small ghost'}))+paperRows(s)+'</section><div class="dash-stack"><section class="panel">'+panelHead("Today's plan",plan.length?plan.filter(x=>x.done).length+' of '+plan.length+' tasks complete':'Plan your next study session',btn('Add task','edit','tasks',{glyph:'plus',cls:'small'}))+
 (plan.length?plan.slice(0,5).map(taskRow).join(''):empty('No tasks scheduled','Add a session for today.',btn('Open planner','nav','planner',{cls:'small'}),'calendar'))+'</section><section class="panel">'+panelHead('Revision queue','Notes scheduled for review',btn('Open revision','nav','revision',{cls:'small ghost'}))+
 (upcoming.length?upcoming.map(n=>'<div class="listline"><div class="line-main"><span class="mini-icon">'+icon('layers')+'</span><div><strong>'+linkButton(n.title,'read-note',n.id)+'</strong><small>'+e(dateLabel(n.due))+'</small></div></div></div>').join(''):empty('Nothing due today','Set a review date on a note to add it here.','','layers'))+
 '</section></div></div>'+
 (primary?'<div class="dash-grid"><section class="panel">'+panelHead('Study resources','Your linked files and past-question analysis')+'<div class="listline"><div class="line-main"><span class="mini-icon">'+icon('folder')+'</span><div><strong>'+linkButton('Notes & files','nav','notes')+'</strong><small>'+(browserStorage?'Notes and uploads saved on this device':library.length+' linked Library files')+'</small></div></div></div><div class="listline"><div class="line-main"><span class="mini-icon">'+icon('question')+'</span><div><strong>'+linkButton('PYQ analysis','nav','pyq')+'</strong><small>'+SEED.pyq.questions.length+' imported questions and demand summaries</small></div></div></div></section><section class="panel">'+panelHead('Map practice','Explore places and try Prelims-style questions',btn('Open atlas','nav','atlas',{cls:'small'}))+'<p class="muted">Search countries, major cities, rivers, mountain ranges, strategic locations and organisations.</p></section></div>':'');
}
function syllabus() {
 const shared=filters.mode==='shared';
 const search=filters.q??'';
 const selectedPaper=filters.paper??'';
 const selectedPapers=selectedPaper.split('|');
 const criteria=(m)=> (!selectedPaper||m.papers?.some(p=>selectedPapers.includes(p))) &&
  (!filters.status||(m.status??'not-started')===filters.status) && (!shared||(m.papers??[]).length>1);
 const groupList=groups().map(g=>{
   const match=includes(search,g.title,g.domain,g.description);
   const micros=g.micros.filter(m=>criteria(m)&&(match||includes(search,m.title,m.id,m.angles?.flat(Infinity)??[])));
   return {...g,valid:(!search||match)&&!shared&&!selectedPaper&&!filters.status||micros.length>0,visibleMicros:micros};
 }).filter(g=>g.valid);
 const grouped=paged(groupList,18);
 const list=grouped.items.map(g=>{
   const open=expanded.has(g.id)||Boolean(search);
   const complete=g.micros.filter(m=>m.status==='done').length;
   const related=(g.related??[]).filter(x=>groupList.some(gr=>gr.id===x.id)||topicName(x.id));
   return '<section class="section-card"><div class="section-title"><button type="button" aria-expanded="'+open+'"'+attrs('expand',g.id)+'>'+icon(open?'down':'chevron')+'<span><strong>'+e(g.title)+'</strong><small>'+e(g.domain||'Study topic')+' · '+g.visibleMicros.length+' '+(g.visibleMicros.length===1?'microtopic':'microtopics')+'</small></span></button><div class="section-side">'+(g.status?statusTag(g.status):'<small>'+complete+'/'+g.micros.length+' complete</small>')+'</div>'+ibtn('Edit topic','pen','edit','topics',g.id)+'</div>'+
   (open?'<div class="section-body">'+(g.description?'<p>'+e(g.description)+'</p>':'')+
   (related.length?'<div class="tagset"><span class="tag muted">Related topics</span>'+related.map(x=>'<button class="tag linklike" type="button" title="'+e(x.reason??'Linked topic')+'"'+attrs('focus-topic',x.id)+'>'+e(topicName(x.id)||x.id)+'</button>').join('')+'</div>':'')+
   g.visibleMicros.map(m=>'<div class="micro-row"><button class="check" type="button" aria-label="'+(m.status==='done'?'Mark incomplete':'Mark complete')+'" aria-pressed="'+(m.status==='done')+'"'+attrs('toggle-micro',m.id)+'>'+(m.status==='done'?icon('check'):'')+'</button><div>'+linkButton(m.title,'read-micro',m.id)+'<div class="tagset">'+((m.papers??[]).length?m.papers.map(x=>tag(x)).join(''):tag('Optional reference','muted'))+(m.status==='in-progress'?statusTag(m.status):'')+'</div></div>'+ibtn('Edit microtopic','pen','edit','micros',m.id)+'</div>').join('')+
   '<div class="modal-actions">'+btn('Add microtopic','new-micro',g.id,{glyph:'plus',cls:'small'})+btn('Add linked note','new-note',g.id,{glyph:'notes',cls:'small ghost'})+'</div></div>':'')+'</section>';
 }).join('');
 const combined=selectedPaper.includes('|')?[[selectedPaper,'Prelims GS I & CSAT']]:[];
 return pageHead(project==='upsc'?'Master syllabus':'RRB syllabus',project==='upsc'?'Track topics and microtopics and browse connections across exam papers.':'Track topics for the RRB NTPC Graduate examination.',btn('Add topic','edit','topics',{cls:'primary',glyph:'plus'}))+
 (project==='upsc'?tabstrip([['all','All topics'],['shared','Cross-paper links']],shared?'shared':'all','mode'):'')+
 '<div class="filters">'+textField('q','Search syllabus…',search)+filterSelect('paper','Paper',[['','All papers'],...combined,...papers()],selectedPaper)+filterSelect('status','Completion status',[['','All statuses'],...Object.entries(statusNames)],filters.status)+'</div>'+
 '<p class="summary">'+groupList.length+' topics · '+groupList.reduce((n,g)=>n+g.visibleMicros.length,0)+' microtopics'+(shared?' with links across papers':'')+'</p>'+
 '<div class="stack">'+(list||empty('No matching topics','Change your filters or add a topic.'))+'</div>'+grouped.controls;
}
function noteCards(notes, kind='notes') {
 const pages=paged(notes,20);
 return '<div class="stack">'+(pages.items.map(n=>'<article class="section-card text-row"><div class="row-content"><h3>'+linkButton(n.title,'read-note',n.id)+'</h3><div class="tagset">'+[n.kind,n.paper,topicName(n.topic)].filter(Boolean).map(x=>tag(x)).join('')+
 (n.due?tag('Review '+dateLabel(n.due),n.due<=today()?'progress':'muted'):'')+[n.l1?'Level 1':'',n.l2?'Level 2':'',n.l3?'Level 3':''].filter(Boolean).map(x=>tag(x,'muted')).join('')+'</div>'+
 (n.takeaway?'<p>'+e(n.takeaway)+'</p>':'')+'</div><div class="row-actions">'+(kind==='revision'?btn('Review','read-note',n.id,{cls:'small'}):'')+ibtn('Edit note','pen','edit','notes',n.id)+'</div></article>').join('')||empty('No matching notes',kind==='revision'?'Add notes and schedule their next review.':'Create a note with up to three revision levels.',btn('Add note','edit','notes',{glyph:'plus',cls:'small'}),'notes'))+'</div>'+pages.controls;
}
function filesView() {
 const common=records('files');
 const uploads=fileState[project].map(x=>({...x,...common[x.id],origin:'Upload'}));
 const links=(project==='upsc'?library:[]).map(x=>({...x,...common[x.id],origin:'ChatGPT Library'}));
 const extra=Object.values(common).filter(x=>x.origin==='Web link').map(x=>({...x,name:x.name||x.title}));
 const files=active([...uploads,...links,...extra]).filter(x=>(!filters.origin||x.origin===filters.origin)&&
   includes(filters.q,x.title,x.name,x.paper,x.tags,topicName(x.topic)));
 const pages=paged(files,20);
 return '<div class="uploadzone"><div><strong>Upload study material</strong><p>'+(browserStorage?'Stored in this browser':'Private file storage')+' · up to 25 MB per file</p></div><div class="row-actions">'+btn('Upload file','upload',null,{cls:'primary small',glyph:'upload'})+btn('Add link','edit','files',{cls:'small',glyph:'link'})+'</div><input type="file" id="upload-input" multiple hidden></div>'+
 '<div class="filters">'+textField('q','Search files and tags…',filters.q)+filterSelect('origin','File source',[['','All sources'],'ChatGPT Library','Upload','Web link'],filters.origin)+'</div>'+
 (filesError?'<p class="form-error" role="status">'+e(filesError)+' '+linkButton('Retry','reload')+'</p>':'')+
 '<p class="summary">'+files.length+' files or links</p><div class="stack">'+(pages.items.map(f=>{
   const upload=f.origin==='Upload';
   const url=upload?'/api/'+project+'/files/'+encodeURIComponent(f.id):safeUrl(f.url);
   const open=upload&&browserStorage?btn('Download','download-upload',f.id,{cls:'small',glyph:'download'})
      :url?'<a class="btn small" href="'+e(url)+'"'+(upload?' download':' target="_blank" rel="noopener noreferrer"')+'>'+icon(upload?'download':'link')+(upload?'Download':'Open')+'</a>':'';
   return '<article class="section-card text-row"><span class="mini-icon">'+icon(f.origin==='Upload'?'folder':'link')+'</span><div class="row-content"><h3>'+e(f.title||f.name)+'</h3><p>'+e([f.origin,size(f.size),f.paper,topicName(f.topic),f.tags].filter(Boolean).join(' · '))+'</p></div><div class="row-actions">'+open+ibtn('Edit file details','pen','edit','files',f.id)+'</div></article>';
 }).join('')||empty('No matching files','Upload a file or link a resource.','','folder'))+'</div>'+pages.controls;
}
function notesView() {
 const files=filters.tab==='files';
 return pageHead('Notes & files',browserStorage?'Keep notes, files and links in this browser.':'Keep study notes, uploads and links together.',btn(files?'Add link':'Add note','edit',files?'files':'notes',{cls:'primary',glyph:'plus'}))+
 tabstrip([['notes','Notes'],['files','Files & Library']],files?'files':'notes','tab')+
 (files?filesView():'<div class="filters">'+textField('q','Search notes…',filters.q)+filterSelect('paper','Paper',[['','All papers'],...papers()],filters.paper)+'</div>'+
 noteCards(noteList().filter(n=>includes(filters.q,n.title,n.takeaway,n.l1,n.l2,n.l3,n.paper,topicName(n.topic))&&(!filters.paper||n.paper===filters.paper))));
}
function revision() {
 const filter=filters.when??'due';
 const notes=noteList().filter(n=>(filter==='all'||(filter==='due'&&n.due&&n.due<=today())||(filter==='upcoming'&&n.due>today())||(filter==='unscheduled'&&!n.due))&&
   (!filters.level||Boolean(n[filters.level]))&&includes(filters.q,n.title,n.l1,n.l2,n.l3)).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'));
 return pageHead('Revision','Move from detailed notes to condensed notes and rapid-review sheets.',btn('Add note','edit','notes',{cls:'primary',glyph:'plus'}))+
 tabstrip([['due','Due now'],['upcoming','Upcoming'],['unscheduled','Unscheduled'],['all','All notes']],filter,'when')+
 '<div class="filters">'+textField('q','Search revision notes…',filters.q)+filterSelect('level','Revision level',[['','Any level'],['l1','Level 1 · Detailed notes'],['l2','Level 2 · Condensed notes'],['l3','Level 3 · Quick sheet']],filters.level)+'</div>'+
 '<p class="summary">'+notes.length+' notes'+(filter==='due'?' due':'')+'</p>'+noteCards(notes,'revision');
}
function currentView() {
 const notes=noteList().filter(n=>n.kind==='Current affairs'&&includes(filters.q,n.title,n.takeaway,n.l1,n.l2,n.l3,topicName(n.topic))&&(!filters.paper||n.paper===filters.paper));
 return pageHead('Current affairs','Link events and policy developments to the syllabus and your revision notes.',btn('Add current affair','new-current',null,{cls:'primary',glyph:'plus'}))+
 '<div class="filters">'+textField('q','Search current affairs…',filters.q)+filterSelect('paper','Paper',[['','All papers'],...papers()],filters.paper)+'</div>'+noteCards(notes);
}
function planner() {
 const day=filters.date||today();
 const rows=listRecords('tasks').filter(t=>t.date===day).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
 const time=rows.reduce((n,t)=>n+(Number(t.minutes)||0),0);
 return pageHead('Study planner','Plan daily sessions, set priorities and check off completed work.',btn('Add task','edit','tasks',{cls:'primary',glyph:'plus'}))+
 '<div class="filters"><label class="muted" for="plan-date">Study date</label><input class="field" type="date" id="plan-date" data-filter="date" value="'+e(day)+'">'+btn('Today','filter',today(),{sub:'date',cls:'small'})+'</div>'+
 '<div class="dates">'+Array.from({length:7},(_,i)=>shiftDate(day,i-3)).map(date=>'<button type="button"'+attrs('filter',date,'date')+' aria-pressed="'+(date===day)+'"><small>'+e(dateLabel(date,{weekday:'short'}))+'</small>'+e(dateLabel(date,{day:'numeric'}))+'</button>').join('')+'</div>'+
 '<section class="panel">'+panelHead(dateLabel(day,{weekday:'long',day:'numeric',month:'long'}),rows.filter(t=>t.done).length+' of '+rows.length+' complete · '+time+' minutes planned')+
 (rows.length?rows.map(t=>'<div>'+taskRow(t)+((t.time||t.priority||t.body)?'<p class="summary" style="padding-left:30px;margin-top:4px">'+e([t.time,t.priority,t.body].filter(Boolean).join(' · '))+'</p>':'')+'</div>').join(''):empty('No tasks for this date','Schedule a study session on your selected day.',btn('Add task','edit','tasks',{cls:'small',glyph:'plus'}),'calendar'))+'</section>';
}
function answersView() {
 const entries=listRecords('answers').filter(x=>(!filters.paper||x.paper===filters.paper)&&includes(filters.q,x.title,x.body,x.feedback,x.paper,topicName(x.topic)));
 const pages=paged(entries,20);
 return pageHead('Answer writing','Save prompts, timed responses, marks and feedback.',btn('Add answer','edit','answers',{cls:'primary',glyph:'plus'}))+
 '<div class="filters">'+textField('q','Search prompts and answers…',filters.q)+filterSelect('paper','Paper',[['','All papers'],...papers()],filters.paper)+'</div>'+
 '<div class="stack">'+(pages.items.map(a=>'<article class="section-card text-row"><div class="row-content"><h3>'+linkButton(a.title,'read-record',a.id,'answers')+'</h3><div class="tagset">'+[a.paper,dateLabel(a.date),a.time?a.time+' min':'',a.score!==''&&a.score!=null?a.score+' / '+a.max+' marks':'',topicName(a.topic)].filter(Boolean).map(x=>tag(x)).join('')+'</div><p>'+e(a.feedback||a.body?.slice(0,160)||'Prompt saved for practice.')+'</p></div><div class="row-actions">'+ibtn('Edit answer','pen','edit','answers',a.id)+'</div></article>').join('')||
 empty('No answer-writing entries','Add a prompt, write your response and record the feedback.',btn('Add answer','edit','answers',{cls:'small',glyph:'plus'}),'pen'))+'</div>'+pages.controls;
}
function mocksView() {
 const list=listRecords('mocks');
 const entries=list.filter(x=>(!filters.paper||x.paper===filters.paper)&&includes(filters.q,x.title,x.paper,x.body,x.errors,topicName(x.topic)));
 const pages=paged(entries,20), scored=list.filter(m=>Number(m.max)>0&&m.score!=='');
 const average=scored.length?Math.round(scored.reduce((n,m)=>n+Number(m.score)*100/Number(m.max),0)/scored.length)+'%':'—';
 return pageHead('Mock tests','Log test scores, accuracy, mistakes and follow-up work.',btn('Log mock','edit','mocks',{cls:'primary',glyph:'plus'}))+
 '<div class="stat-strip"><span><strong>'+list.length+'</strong> tests logged</span><span><strong>'+average+'</strong> average score</span></div>'+
 '<div class="filters">'+textField('q','Search tests and errors…',filters.q)+filterSelect('paper','Paper',[['','All papers'],...papers()],filters.paper)+'</div>'+
 '<div class="stack">'+(pages.items.map(m=>'<article class="section-card text-row"><div class="row-content"><h3>'+linkButton(m.title,'read-record',m.id,'mocks')+'</h3><div class="tagset">'+[m.paper,dateLabel(m.date),m.max?m.score+' / '+m.max+' marks':'',m.attempted&&m.correct!==''?pct(Number(m.correct),Number(m.attempted))+'% accuracy':'',topicName(m.topic)].filter(Boolean).map(x=>tag(x)).join('')+'</div><p>'+e(m.errors||m.body||'')+'</p></div>'+ibtn('Edit mock','pen','edit','mocks',m.id)+'</article>').join('')||
 empty('No mock tests logged','Log a mock to see its score and error review here.',btn('Log mock','edit','mocks',{cls:'small',glyph:'plus'}),'test'))+'</div>'+pages.controls;
}
function bluebookPanel() {
 return '<section class="panel" style="margin-bottom:16px">'+panelHead('Prelims Bluebook · 2014–2025','Series A · 1,200 question positions · 1,190 worked analyses · 2,380 practice prompts')+
 '<p class="muted">Open the forensic atlas to explore options, traps, memory anchors, solution methods and source-page previews. Ten positions have source material only.</p>'+
 '<div class="modal-actions"><a class="btn primary small" href="/bluebook/">Open forensic atlas</a>'+
 '<a class="btn small" href="/bluebook/MJR_UPSC_2014_2025_Forensic_Index_FINAL.csv" download>Download question index</a>'+
 '<a class="btn small" href="/bluebook/UPSC_2014_2025_Redundancy_Candidates.csv" download>Download recurrence candidates</a>'+
 '<a class="btn small" href="/bluebook/README_UPSC_Bluebook.txt">Read source notes</a></div></section>';
}
function guideHref(guide) {return '/exam-guides/'+encodeURIComponent(guide.slug)+'/';}
function examGuidesPanel() {
 const guides=SEED.examGuides??[];
 if(!guides.length)return '';
 return '<section class="panel exam-guide-panel">'+panelHead('Competitive exam analysis guides','7 supplied guides · 5 exam families · UPSC-first approach',btn('Browse all guides','nav','guides',{cls:'small ghost'}))+
 '<p class="muted">Open the full study guide, or browse its sections and shared UPSC topics. Updated and earlier editions are kept separate; overlapping question counts are not added together.</p><div class="exam-guide-links">'+guides.map(g=>'<a class="btn small" href="'+guideHref(g)+'">'+icon('book')+e(g.exam+' · '+g.edition)+'</a>').join('')+'</div></section>';
}
function examGuidesView() {
 const guides=SEED.examGuides??[], query=filters.q??'', family=filters.exam??'';
 const matches=guides.filter(g=>(!family||family===g.exam)&&includes(query,g.title,g.description,g.tags,g.sections.map(s=>s.title)));
 return pageHead('Competitive exam analysis guides','Seven complete supplied study documents, integrated into your UPSC-first dashboard.')+
 '<div class="filters">'+textField('q','Search guides, chapters and shared topics…',query)+filterSelect('exam','Exam family',[['','All exam families'],...new Set(guides.map(g=>g.exam))],family)+'</div><p class="summary">'+matches.length+' of '+guides.length+' guides · Separate editions and independent practice records</p><div class="exam-guide-grid">'+(matches.length?matches.map(g=>'<article class="panel exam-guide-card"><div class="tagset">'+tag(g.exam)+tag(g.edition,'muted')+'</div><h2>'+e(g.title)+'</h2><p>'+e(g.description)+'</p><div class="tagset">'+g.tags.map(t=>tag(t,'muted')).join('')+'</div><div class="modal-actions"><a class="btn primary small" href="'+guideHref(g)+'">Open full guide</a></div><details class="exam-guide-sections"'+(query?' open':'')+'><summary>'+g.sections.length+' source sections</summary><ul>'+g.sections.filter(x=>!query||includes(query,g.title,g.tags,x.title)).map(x=>'<li>'+(x.anchor?'<a href="'+guideHref(g)+'#'+encodeURIComponent(x.anchor)+'">'+e(x.title)+'</a>':e(x.title))+'</li>').join('')+'</ul></details><small class="muted">Source: '+e(g.sourceFilename)+'</small></article>').join(''):empty('No matching guides','Try another exam or topic.'))+'</div><p class="summary">The original source classifications, key caveats and historical dates are retained. Public copies omit private names and access links. Two versions of EPFO and SSC CHSL are supplied separately, not double-counted.</p>';
}
function pyqView() {
 const chainMode=project==='upsc'&&filters.tab==='chains';
 const list=chainMode?mergedList('chains',SEED.pyq.chains):mergedList('questions',project==='upsc'?SEED.pyq.questions:[]);
 const years=[...new Set(list.map(x=>x.year).filter(Boolean).map(String))].sort().reverse();
 const matches=list.filter(q=>(chainMode||((!filters.year||String(q.year)===filters.year)&&(!filters.paper||q.paper===filters.paper)))&&
 includes(filters.q,q.id,q.title,q.body,q.paper,q.tags,q.source,q.quality,q.matches,q.analysis,q.refs,topicName(q.topic)));
 const pages=paged(matches,22);
 return pageHead('PYQ analysis','Search past-question entries and keep your analysis and topic links editable.',btn(chainMode?'Add chain':'Add question','edit',chainMode?'chains':'questions',{cls:'primary',glyph:'plus'}))+
 (project==='upsc'&&browserStorage?bluebookPanel()+examGuidesPanel():'')+
 (project==='upsc'?tabstrip([['questions','Questions'],['chains','Repetition chains']],chainMode?'chains':'questions','tab'):'')+
 '<div class="filters">'+textField('q',chainMode?'Search repetition chains…':'Search questions, microtopics or analysis…',filters.q)+
 (chainMode?'':filterSelect('paper','Paper',[['','All papers'],...papers()],filters.paper)+filterSelect('year','Year',[['','All years'],...years],filters.year))+'</div>'+
 '<p class="summary">'+matches.length+' '+(chainMode?'chains':'question entries')+(project==='upsc'&&!chainMode?' · Imported entries retain their transcription or demand-summary labels.':'')+'</p>'+
 '<div class="stack">'+(pages.items.map(q=>'<article class="section-card text-row"><div class="row-content"><h3>'+linkButton(q.title,'read-record',q.id,chainMode?'chains':'questions')+'</h3>'+
 '<div class="tagset">'+(chainMode?(q.refs??[]).map(x=>tag(x,'muted')).join(''):[q.year,q.paper,q.marks?q.marks+' marks':'',q.quality].filter(Boolean).map((x,i)=>tag(x,i===3?'muted':'')).join(''))+'</div>'+
 ((chainMode?q.body:q.analysis)?'<p>'+e((chainMode?q.body:q.analysis).slice(0,155))+'</p>':'')+'</div>'+ibtn('Edit '+(chainMode?'chain':'question'),'pen','edit',chainMode?'chains':'questions',q.id)+'</article>').join('')||
 empty('No matching entries','Try another search or add your own entry.','','question'))+'</div>'+pages.controls;
}
function progressView() {
 const s=stats(),recent=s.tasks.filter(t=>t.date>=shiftDate(today(),-6)&&t.date<=today());
 const completed=recent.filter(t=>t.done);
 const time=completed.reduce((n,t)=>n+(Number(t.minutes)||0),0);
 const quiz=listRecords('quizLog');
 const tracked=groups();
 const doneTopics=tracked.filter(g=>g.micros.length&&g.micros.every(m=>m.status==='done')).length;
 return pageHead('Progress','Review syllabus completion, study sessions and practice activity.')+
 '<section class="metrics-grid" aria-label="Progress summary">'+metric('Completed microtopics',s.done,s.micros.length+' in your active papers','target','','syllabus')+
 metric('Completed study time',(time/60).toFixed(1)+' h','Past 7 days · '+completed.length+' sessions','clock','teal','planner')+
 metric('Fully completed topics',doneTopics,tracked.length+' topics in this workspace','book','purple','syllabus')+
 (project==='upsc'?metric('Map questions',quiz.length,quiz.filter(x=>x.correct).length+' correct attempts','globe','amber','atlas'):metric('Mock tests',s.mocks.length,'Tests logged','test','amber','mocks'))+
 '</section><div class="dash-grid"><section class="panel">'+panelHead('Paper breakdown','Shared microtopics count once in the overall total and once in each linked paper.')+paperRows(s,true)+'</section><section class="panel">'+panelHead('Last 7 study days','Completed study sessions by day')+
 Array.from({length:7},(_,i)=>shiftDate(today(),i-6)).map(day=>{
   const tasks=recent.filter(t=>t.date===day);
   const done=tasks.filter(t=>t.done).length;
   return '<button class="paper-row" type="button"'+attrs('open-day',day)+'><span>'+e(dateLabel(day,{weekday:'short',day:'numeric',month:'short'}))+'</span>'+ruleBar(pct(done,tasks.length))+'<span class="paper-val">'+done+'/'+tasks.length+'</span></button>';
 }).join('')+
 '<div class="listline"><span>Mock tests</span>'+linkButton(String(s.mocks.length),'nav','mocks')+'</div>'+
 (project==='upsc'?'<div class="listline"><span>Answers with a response</span>'+linkButton(String(s.answers.filter(a=>a.body?.trim()).length),'nav','answers')+'</div>':'')+
 '</section></div>';
}
const mapRegions={World:[0,5,360,162],India:[242,45,40,42],'South Asia':[234,43,66,51],'West Asia':[200,40,51,42],Europe:[164,19,63,44],'Southeast Asia':[270,59,62,49],'North America':[10,12,128,83],'South America':[92,73,58,85],Africa:[157,51,82,81]};
function mapGraphic(points,chosen,region='World') {
 const box=mapRegions[region]??mapRegions.World,[x,y,w,h]=box;
 const grid=[];
 for(let gx=0;gx<=360;gx+=15) grid.push('<path class="gridline" d="M'+gx+' 0v180"/>');
 for(let gy=0;gy<=180;gy+=15) grid.push('<path class="gridline" d="M0 '+gy+'h360"/>');
 const mapLand=SEED.map.paths.map(([name,d])=>'<path class="land'+(chosen?.category==='Countries'&&chosen.title===name?' selected-land':'')+'" fill-rule="evenodd" d="'+d+'"/>').join('');
 const ordered=chosen?[...points.filter(p=>p.id!==chosen.id),chosen]:points;
 const pins=ordered.filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon)).map(p=>{
   const px=180+p.lon,py=90-p.lat;
   if(px<x||px>x+w||py<y||py>y+h)return '';
   return '<circle class="map-pin'+(p.id===chosen?.id?' selected':'')+'" cx="'+px+'" cy="'+py+'" r="'+(w*(p.id===chosen?.id?0.008:0.0039))+'"'+attrs('pick-place',p.id)+'><title>'+e(p.title)+'</title></circle>';
 }).join('');
 return '<svg class="world-map" viewBox="'+box.join(' ')+'" role="img" aria-label="Map of '+e(region)+' with markers for visible search results" xmlns="http://www.w3.org/2000/svg">'+grid.join('')+mapLand+pins+'</svg>';
}
function atlasView() {
 const practice=filters.tab==='practice';
 if (practice) return mapPractice();
 const category=filters.category??'All';
 const region=filters.region??'World';
 const sort=filters.sort??'Name';
 const regionName=filters.country??'';
 const places=atlasPlaces().filter(p=>(category==='All'||p.category===category)&&(!regionName||p.region===regionName)&&includes(filters.q,p.title,p.region,p.category,p.body)).sort((a,b)=>{
   if (sort==='West to east') return a.lon-b.lon;
   if (sort==='North to south') return b.lat-a.lat;
   return a.title.localeCompare(b.title);
 });
 const countryList=[...new Set(atlasPlaces().filter(p=>p.category==='Cities'&&p.region).map(p=>p.region))].sort();
 const chosen=atlasPlaces().find(p=>p.id===selectedPlace);
 const pages=paged(places,28);
 return pageHead('Map atlas','Find locations and practise map-based Prelims questions.',btn('Add location','edit','locations',{cls:'primary',glyph:'plus'}))+
 tabstrip([['explore','Explore map'],['practice','Prelims practice']],'explore','tab')+
 '<div class="filters">'+textField('q','Search places…',filters.q)+filterSelect('category','Map category',categories,category)+filterSelect('region','Map region',Object.keys(mapRegions),region)+
 filterSelect('sort','Sort locations',['Name','West to east','North to south'],sort)+(category==='Cities'?filterSelect('country','City country',[['','All city countries'],...countryList],filters.country):'')+'</div>'+
 '<div class="atlas-layout"><section class="panel map-panel">'+mapGraphic(pages.items,chosen,region)+
 '<p class="map-key">Markers show the current results page. River and mountain markers indicate representative points. Boundaries are for geographic study.</p>'+
 (chosen?'<div class="map-info"><div class="panel-head"><div><h3>'+e(chosen.title)+'</h3><p>'+e([chosen.category,chosen.region].filter(Boolean).join(' · '))+'</p></div>'+ibtn('Edit location','pen','edit','locations',chosen.id)+'</div><p>'+e(chosen.lat.toFixed(2)+'°, '+chosen.lon.toFixed(2)+'°')+'</p>'+(chosen.body?'<p>'+e(chosen.body)+'</p>':'')+'</div>':'')+
 '</section><section class="panel">'+panelHead('Locations',places.length+' matches')+'<div class="place-list">'+(pages.items.map(p=>'<div class="place-row'+(p.id===selectedPlace?' selected':'')+'"><div>'+linkButton(p.title,'pick-place',p.id)+'<small>'+e([p.category,p.region].filter(Boolean).join(' · '))+'</small></div>'+ibtn('Edit location','pen','edit','locations',p.id)+'</div>').join('')||empty('No matching places','Try a different search or add a location.','','pin'))+'</div>'+pages.controls+'</section></div>';
}
function mapPractice() {
 const list=quizItems();
 const question=list.find(q=>q.id===selectedQuiz)||list[0];
 const log=listRecords('quizLog');
 let panel;
 if (!question) panel=empty('No map questions','Add an editable multiple-choice question.',btn('Add question','edit','quiz',{cls:'small',glyph:'plus'}),'question');
 else {
   const answerShown=quizSelection!==null;
   panel='<section class="panel">'+panelHead(question.title,'Question '+(list.findIndex(q=>q.id===question.id)+1)+' of '+list.length,ibtn('Edit map question','pen','edit','quiz',question.id))+
     '<div class="quiz-options">'+question.options.map((o,i)=>'<button type="button" class="quiz-option'+(answerShown?(i===question.answer?' correct':i===quizSelection?' incorrect':''):'')+'"'+attrs('answer-quiz',question.id,i)+(answerShown?' disabled':'')+'>'+e(String.fromCharCode(65+i)+'. '+o)+'</button>').join('')+'</div>'+
     (answerShown?'<p class="record-body"><strong>'+(quizSelection===question.answer?'Correct. ':'Review this one. ')+'</strong>'+e(question.explanation)+'</p>':'')+
     '<div class="modal-actions">'+btn('Next question','next-quiz',question.id,{cls:'small'})+'</div></section>';
   if(answerShown&&question.location){
      const point=atlasPlaces().find(p=>norm(p.title)===norm(question.location));
      if(point) panel='<div class="atlas-layout">'+panel+'<section class="panel map-panel">'+mapGraphic([point],point)+'<p class="map-key">'+e(point.title)+'</p></section></div>';
   }
 }
 return pageHead('Map atlas','Find locations and practise map-based Prelims questions.',btn('Add question','edit','quiz',{cls:'primary',glyph:'plus'}))+
 tabstrip([['explore','Explore map'],['practice','Prelims practice']],'practice','tab')+
 '<div class="stat-strip"><span><strong>'+log.length+'</strong> attempts</span><span><strong>'+log.filter(x=>x.correct).length+'</strong> correct</span></div>'+
 (question?'<div class="filters">'+filterSelect('quizQuestion','Choose a map question',list.map((q,i)=>[q.id,(i+1)+'. '+q.title]),question.id)+'</div>':'')+panel;
}
const views={overview,syllabus,notes:notesView,revision,current:currentView,planner,answers:answersView,mocks:mocksView,pyq:pyqView,atlas:atlasView,progress:progressView,materials:materialsView,guides:examGuidesView};
function bindFilterFocus(info) {
 if (!info) return;
 const next=document.querySelector('[data-filter="'+info.key+'"]');
 if(next){
   next.focus({preventScroll:true});
   if(typeof info.start==='number'&&next.setSelectionRange) next.setSelectionRange(info.start,info.end);
 }
}
function render(focus) {
 renderNav();
 syncIndicator();
 $('content').innerHTML=loadError
  ?pageHead(overviewTitle(),browserStorage?'Your study workspace in this browser':'Your private study workspace')+empty('Could not open your workspace',loadError,btn('Retry','reload',null,{cls:'small'}))
  :views[view]();
 bindFilterFocus(focus);
}
function modal(title, body) {
 const dlg=$('modal');
 $('modal-content').innerHTML='<div class="modal-head"><h2 id="modal-title">'+e(title)+'</h2>'+ibtn('Close dialog','cross','close')+'</div><div class="modal-body">'+body+'</div>';
 if(!dlg.open)dlg.showModal();
}
function closeModal(){if($('modal').open)$('modal').close();}
const types={topics:'topic',micros:'microtopic',notes:'note',tasks:'study task',answers:'answer',mocks:'mock test',questions:'question',chains:'repetition chain',locations:'location',quiz:'map question',files:'file link'};
function record(type,key) {
 if(!key) return null;
 if(type==='files') {
   const uploaded=fileState[project].find(x=>x.id===key);
   const linked=project==='upsc'?library.find(x=>x.id===key):null;
   return uploaded?{...uploaded,origin:'Upload',...records(type)[key]}
    :linked?{...linked,origin:'ChatGPT Library',...records(type)[key]}:records(type)[key];
 }
 const sources={topics:groupById,micros:baseMicros,questions:questionById,chains:chainById,locations:placeById,quiz:quizById};
 const source = sources[type]?.[key], saved = records(type)[key];
 return source||saved ? {...source,...saved} : null;
}
function input(name,label,value='',options={}) {
 const {type='text',wide=false,required=false,placeholder='',min,max,step,maxlength=400}=options;
 const attr='<input class="field" name="'+e(name)+'" type="'+e(type)+'" value="'+e(value??'')+'" placeholder="'+e(placeholder)+'"'+(required?' required':'')+
 (min!=null?' min="'+e(min)+'"':'')+(max!=null?' max="'+e(max)+'"':'')+(step!=null?' step="'+e(step)+'"':'')+(type==='text'?' maxlength="'+maxlength+'"':'')+'>';
 return '<label'+(wide?' class="wide"':'')+'>'+e(label)+attr+'</label>';
}
function textarea(name,label,value='',options={}) {
 const {required=false,placeholder='',limit=60000}=options;
 return '<label class="wide">'+e(label)+'<textarea class="field" name="'+e(name)+'" maxlength="'+limit+'" placeholder="'+e(placeholder)+'"'+(required?' required':'')+'>'+e(value)+'</textarea></label>';
}
function select(name,label,list,value,options={}) {
 const {multi=false,wide=false,required=false}=options;
 const chosen=multi?(value??[]):[value];
 return '<label'+(wide?' class="wide"':'')+'>'+e(label)+'<select class="field" name="'+e(name)+'"'+(multi?' multiple':'')+(required?' required':'')+'>'+
 list.map(item=>{const [val,text]=Array.isArray(item)?item:[item,item];return '<option value="'+e(val)+'"'+(chosen.includes(val)?' selected':'')+'>'+e(text)+'</option>';}).join('')+'</select></label>';
}
const selectPaper=(value,required=false)=>select('paper','Exam paper',[['','Choose a paper'],...papers()],value,{required});
function selectTopic(value) {
 const group=groups();
 const options=group.flatMap(g=>[[g.id,g.title],...g.micros.map(m=>[m.id,'  · '+m.title])]);
 return select('topic','Linked topic or microtopic',[['','No topic selected'],...options],value);
}
const fieldDate=(name,label,value)=>input(name,label,value,{type:'date'});
const fieldNumber=(name,label,value,min,max,step=1)=>input(name,label,value,{type:'number',min,max,step});
const titleField=(value,label='Title')=>input('title',label,value,{wide:true,required:true,maxlength:1600});
const statusField=(status)=>select('status','Completion',Object.entries(statusNames),status??'not-started');
const topicChoice=(value)=>select('group','Parent topic',groups().map(g=>[g.id,g.title]),value,{required:true});
function edit(type,key='',defaults={}) {
 if(!loaded){showToast(loadError||'Please wait for your workspace to open.');return;}
 const existing=record(type,key);
 const obj={...defaults,...existing};
 let form='', help='';
 if(type==='topics'){
   form=titleField(obj.title,'Topic name')+input('domain','Subject or domain',obj.domain)+statusField(obj.status)+textarea('description','Study scope',obj.description)+
     select('related','Related topics',groups().filter(g=>g.id!==key).map(g=>[g.id,g.title]),obj.related?.map(x=>x.id),{multi:true,wide:true});
 } else if(type==='micros'){
   form=titleField(obj.title,'Microtopic name')+topicChoice(obj.group)+statusField(obj.status)+select('papers','Linked papers',papers(),obj.papers,{multi:true,wide:true})+textarea('detail','Personal scope or notes',obj.detail);
   help='Link more than one exam paper to track this microtopic across papers.';
 } else if(type==='notes'){
   form=titleField(obj.title)+select('kind','Note type',['Study note','Current affairs','Revision sheet'],obj.kind??'Study note')+selectPaper(obj.paper)+selectTopic(obj.topic)+
     fieldDate('date','Note or event date',obj.date??today())+fieldDate('due','Next review',obj.due)+input('source','Source URL',obj.source,{type:'url'})+
     input('takeaway','Key takeaway',obj.takeaway,{wide:true,maxlength:1500})+
     textarea('l1','Level 1 · Detailed notes',obj.l1,{placeholder:'Concept, evidence, examples and source notes'})+
     textarea('l2','Level 2 · Condensed notes',obj.l2,{placeholder:'Summarise the key points from Level 1'})+
     textarea('l3','Level 3 · Rapid-review sheet',obj.l3,{placeholder:'Recall cues, diagrams to draw, examples or facts'});
 } else if(type==='tasks'){
   form=titleField(obj.title,'Study task')+fieldDate('date','Study date',obj.date??filters.date??today())+input('time','Start time',obj.time,{type:'time'})+
     selectPaper(obj.paper)+selectTopic(obj.topic)+fieldNumber('minutes','Planned minutes',obj.minutes,1,1440)+
     select('priority','Priority',['Normal','High','Low'],obj.priority??'Normal')+textarea('body','Plan or checklist',obj.body);
 } else if(type==='answers'){
   form=titleField(obj.title,'Prompt or answer title')+selectPaper(obj.paper)+selectTopic(obj.topic)+fieldDate('date','Practice date',obj.date??today())+
     fieldNumber('time','Minutes taken',obj.time,1,600)+fieldNumber('score','Marks awarded',obj.score,0,1000,0.25)+fieldNumber('max','Maximum marks',obj.max,1,1000)+
     textarea('body','Your answer',obj.body)+textarea('feedback','Feedback and improvements',obj.feedback);
 } else if(type==='mocks'){
   form=titleField(obj.title,'Test name')+selectPaper(obj.paper)+selectTopic(obj.topic)+fieldDate('date','Test date',obj.date??today())+
     fieldNumber('time','Minutes taken',obj.time,1,600)+fieldNumber('score','Score',obj.score,-500,2000,0.01)+fieldNumber('max','Maximum marks',obj.max,1,2000)+
     fieldNumber('attempted','Questions attempted',obj.attempted,0,500)+fieldNumber('correct','Correct answers',obj.correct,0,500)+
     textarea('errors','Errors or weak areas',obj.errors)+textarea('body','Review and follow-up',obj.body);
 } else if(type==='questions'){
   form=textarea('title','Question or demand summary',obj.title,{required:true,limit:12000})+selectPaper(obj.paper)+selectTopic(obj.topic)+
     fieldNumber('year','Year',obj.year,1950,2100)+fieldNumber('marks','Marks',obj.marks,0,500)+fieldNumber('wordLimit','Word limit',obj.wordLimit,0,3000)+
     input('quality','Text status',obj.quality,{wide:true})+input('source','Source reference',obj.source,{wide:true,maxlength:1500})+
     input('tags','Tags',obj.tags,{wide:true,maxlength:1500})+textarea('optionText','MCQ choices (if applicable)',obj.optionText)+input('answerKey','Answer key (if applicable)',obj.answerKey)+textarea('analysis','Analysis or model approach',obj.analysis);
 } else if(type==='chains'){
   form=titleField(obj.title,'Repeated theme')+input('refs','Question IDs, separated by commas',obj.refs?.join(', '),{wide:true,maxlength:3000})+textarea('body','Pattern, evidence and preparation notes',obj.body);
 } else if(type==='locations'){
   form=titleField(obj.title,'Place name')+select('category','Category',categories.slice(1),obj.category??'Cities')+input('region','Country or region',obj.region)+
     input('lat','Latitude',obj.lat,{type:'number',step:'any',min:-90,max:90,required:true})+input('lon','Longitude',obj.lon,{type:'number',step:'any',min:-180,max:180,required:true})+
     textarea('body','Map note',obj.body);
 } else if(type==='quiz'){
   form=textarea('title','Question',obj.title,{required:true,limit:12000})+
     [0,1,2,3].map(i=>input('opt'+i,'Option '+String.fromCharCode(65+i),obj.options?.[i],{required:true,maxlength:2000})).join('')+
     select('answer','Correct option',[['0','A'],['1','B'],['2','C'],['3','D']],String(obj.answer??0))+
     input('location','Place to reveal on map',obj.location)+textarea('explanation','Explanation',obj.explanation);
 } else if(type==='files'){
   const liveLink=!obj.origin||obj.origin==='Web link';
   form=titleField(obj.title||obj.name,'Display name')+(liveLink?input('url','Link URL',obj.url,{type:'url',wide:true,required:true}):'')+
     selectPaper(obj.paper)+selectTopic(obj.topic)+input('tags','Tags',obj.tags,{wide:true,maxlength:1500});
 }
 const remove=existing?btn(existing.origin==='Upload'?'Delete upload':'Remove','confirm-remove',type,{sub:key,cls:'small danger'}):'';
 modal((existing?'Edit ':'Add ')+types[type],(help?'<p class="form-note">'+e(help)+'</p>':'')+
   '<form id="editor" data-type="'+e(type)+'" data-key="'+e(key)+'"><div class="form-grid">'+form+'</div><p class="form-error" id="form-error" role="alert"></p><div class="form-footer">'+
   remove+btn('Cancel','close')+'<button type="submit" class="btn primary">Save changes</button></div></form>');
}
function readNote(key,level=filters.level??'l1') {
 const note=record('notes',key);
 if(!note) return;
 const available=['l1','l2','l3'].filter(x=>note[x]);
 if(!note[level]&&available.length) level=available[0];
 const source=safeUrl(note.source);
 modal(note.title,'<div class="tagset">'+[note.kind,note.paper,topicName(note.topic),note.due?'Review '+dateLabel(note.due):'',note.reviewed?'Reviewed '+dateLabel(note.reviewed):''].filter(Boolean).map(x=>tag(x)).join('')+'</div>'+
   (note.takeaway?'<p class="record-body"><strong>'+e(note.takeaway)+'</strong></p>':'')+
   '<div class="modal-actions">'+[['l1','Level 1 · Detailed'],['l2','Level 2 · Condensed'],['l3','Level 3 · Quick sheet']].map(([x,l])=>btn(l,'read-note',key,{sub:x,cls:x===level?'primary small':'small'})).join('')+'</div>'+
   '<p class="record-body" style="margin-top:12px">'+e(note[level]||'This revision level is empty. Edit the note to add it.')+'</p>'+
   (source?'<p><a href="'+e(source)+'" target="_blank" rel="noopener noreferrer">Open source</a></p>':'')+
   '<div class="modal-actions">'+btn('Edit note','edit','notes',{sub:key,glyph:'pen',cls:'small'})+
   btn('Mark reviewed','review-note',key,{glyph:'check',cls:'small'})+btn('Review in 7 days','reschedule',key,{glyph:'calendar',cls:'small'})+'</div>');
}
function readMicro(key) {
 const item=record('micros',key);
 if(!item) return;
 const related=noteList().filter(n=>n.topic===key);
 const group=record('topics',item.group);
 modal(item.title,'<div class="tagset">'+statusTag(item.status)+(item.papers??[]).map(x=>tag(x)).join('')+'</div>'+
   (group?'<p class="muted">'+e(group.title)+'</p>':'')+
   (item.detail?'<p class="record-body">'+e(item.detail)+'</p>':'')+
   ((item.angles??[]).length?'<h3 style="margin-top:13px">Syllabus perspectives</h3><ul>'+item.angles.map(([subject,scope,phrase,pp])=>'<li><strong>'+e(subject)+'</strong> · '+e(scope)+' · '+e(phrase)+' <span class="muted">('+e(pp.join(', '))+')</span></li>').join('')+'</ul>':'')+
   (related.length?'<h3>Linked notes</h3><div class="modal-actions">'+related.map(n=>btn(n.title,'read-note',n.id,{cls:'small'})).join('')+'</div>':'')+
   '<div class="modal-actions">'+btn('Edit microtopic','edit','micros',{sub:key,glyph:'pen',cls:'small'})+btn('Add linked note','new-note',key,{glyph:'plus',cls:'small'})+
   btn('Find matching PYQs','find-pyq',item.title,{glyph:'question',cls:'small'})+'</div>');
}
function readRecord(type,key) {
 const obj=record(type,key);
 if(!obj)return;
 const sections={answers:[['Answer','body'],['Feedback','feedback']],mocks:[['Errors','errors'],['Review','body']],questions:[['MCQ choices','optionText'],['Answer key','answerKey'],['Analysis','analysis'],['Source','source'],['Mapped microtopics','matches']],chains:[['Pattern and preparation','body'],['Question IDs','refs']]};
 const list=sections[type]??[];
 modal(obj.title,'<div class="tagset">'+[obj.paper,obj.year,dateLabel(obj.date),obj.quality,topicName(obj.topic)].filter(Boolean).map(x=>tag(x)).join('')+'</div>'+
 list.filter(([,key])=>Array.isArray(obj[key])?obj[key].length:obj[key]).map(([label,key])=>'<div style="margin-top:12px"><h3>'+e(label)+'</h3><p class="record-body">'+e(Array.isArray(obj[key])?obj[key].join(', '):obj[key])+'</p></div>').join('')+
 '<div class="modal-actions">'+btn('Edit '+types[type],'edit',type,{sub:key,glyph:'pen',cls:'small'})+
 (type==='questions'&&project==='upsc'&&obj.paper!=='Prelims GS I'?btn('Practise this answer','practice-question',key,{glyph:'pen',cls:'small'}):'')+'</div>');
}
function noteReview(key,days) {
 const saved=records('notes')[key];
 if(!saved) return;
 if(save('notes',key,{...saved,reviewed:today(),due:days?shiftDate(today(),days):'',updated:new Date().toISOString()},days?'Review scheduled':'Review completed')) readNote(key);
}
function submitEditor(event) {
 const form=event.target;
 if (form.id!=='editor') return;
 event.preventDefault();
 const type=form.dataset.type;
 const key=form.dataset.key||id();
 const previous=record(type,form.dataset.key)??{};
 const values=new FormData(form);
 const data=Object.fromEntries([...values].map(([k,v])=>[k,String(v).trim()]));
 const error=(message)=>{$('form-error').textContent=message;};
 if(data.title!==undefined&&!data.title) return error('Enter a title.');
 if(type==='topics'){
   data.related=values.getAll('related').map(key=>previous.related?.find(x=>x.id===key)??{id:key,reason:'Linked for preparation.'});
 }
 if(type==='micros'){
   data.papers=values.getAll('papers');
   if(!data.group)return error('Add or select a parent topic.');
 }
 if (type==='mocks'||type==='answers'){
   if(data.score!==''&&data.max==='')return error('Enter maximum marks for this score.');
   if(data.score!==''&&Number(data.score)>Number(data.max))return error('Marks cannot exceed the maximum.');
   if(type==='mocks'&&data.correct!==''&&(data.attempted===''||Number(data.correct)>Number(data.attempted)))return error('Enter the attempted questions. Correct answers cannot exceed attempts.');
 }
 if(type==='tasks'){
   data.done=Boolean(previous.done);
   if(!data.date)return error('Choose a study date.');
 }
 if(type==='chains')data.refs=data.refs.split(',').map(x=>x.trim()).filter(Boolean);
 if(type==='locations'){data.lat=Number(data.lat);data.lon=Number(data.lon);}
 if(type==='quiz'){
   data.answer=Number(data.answer);
   data.options=[0,1,2,3].map(i=>data['opt'+i]);
   if(data.options.some(x=>!x)||new Set(data.options.map(norm)).size!==4)return error('Enter four distinct options.');
   for(let i=0;i<4;i++)delete data['opt'+i];
 }
 if(type==='files'){
   if(data.url&&!safeUrl(data.url))return error('Enter a valid HTTPS or HTTP URL.');
   data.origin=previous.origin??'Web link';
   if(data.origin==='Web link')data.name=data.title;
 }
 if(type==='tasks'&&view==='planner')filters.date=data.date;
 if(type==='micros')expanded.add(data.group);
 if(type==='locations'&&view==='atlas'){selectedPlace=key;filters.q=data.title;filters.page=0;}
 const value={...records(type)[key],...data,id:key,updated:new Date().toISOString()};
 if(save(type,key,value)) closeModal();
}
function removePreview(type,key) {
 const obj=record(type,key);
 if(!obj)return;
 const upload=obj.origin==='Upload';
 modal(upload?'Delete uploaded file?':'Remove '+types[type]+'?',
 '<p class="record-body">'+e(obj.title||obj.name)+'</p><p class="form-note">'+
 (upload?'This permanently deletes the uploaded file from this Site.':type==='topics'?'This removes the topic and its microtopics from your active syllabus view.':obj.origin==='ChatGPT Library'?'This removes the shortcut from the Site. Your Library file stays in your account.':'This removes the entry from your workspace.')+
 '</p><div class="modal-actions">'+btn('Cancel','edit',type,{sub:key})+btn(upload?'Delete file':'Remove entry','remove',type,{sub:key,cls:'danger'})+'</div>');
}
async function removeRecord(type,key) {
 const item=record(type,key); if(!item)return;
 if (type==='files'&&item.origin==='Upload') {
   const p=project;
   try {
     await api('files/'+encodeURIComponent(key),{method:'DELETE'},p);
     fileState[p]=fileState[p].filter(f=>f.id!==key);
   } catch(error){showToast(error.message);return;}
   if(p!==project) return;
   save(type,key,null,'File deleted');
 } else save(type,key,{...records(type)[key],id:key,hidden:true},'Entry removed');
 closeModal();
}
async function uploadFiles(fileList) {
 const p=project;
 const list=[...fileList];
 if(!list.length) return;
 let saved=0;
 const errors=[];
 for(const file of list) {
   if(file.size===0||file.size>25*1024*1024) {errors.push(file.name+' must be between 1 byte and 25 MB.');continue;}
   try {
     const entry=await api('files',{method:'POST',body:file,headers:{'x-file-name':encodeURIComponent(file.name),'content-type':'application/octet-stream'}},p);
     fileState[p].unshift(entry);
     saved++;
   }catch(error){errors.push(file.name+': '+error.message);}
 }
 if(p===project)render();
 if(saved)showToast(saved+' '+(saved===1?'file uploaded':'files uploaded'));
 if(errors.length)modal('Upload results','<p>'+e(saved+' files uploaded.')+'</p><ul>'+errors.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul>');
}
function focusTopic(key) {
 const group=record('topics',key);
 if(!group)return;
 closeModal();
 navTo('syllabus',project,{q:group.title});
 expanded.add(key);
 render();
}
function globalSearch() {
 modal('Search workspace','<input type="search" class="field" id="modal-search" aria-label="Search all workspace content" placeholder="Search syllabus, notes, files, questions or places…" style="width:100%"><div id="search-results" class="modal-search-results"><p class="summary">Type at least two characters.</p></div>');
 $('modal-search').focus();
}
function runSearch(query) {
 const result=$('search-results');
 if(query.trim().length<2){result.innerHTML='<p class="summary">Type at least two characters.</p>';return;}
 const match=(...parts)=>includes(query,...parts);
 const pool=[
   ...(project==='upsc'?['tables','charts','geography','profiles'].flatMap(k=>SEED.materials[k].filter(x=>match(x.title,x.source)).slice(0,3).map(x=>['Study material',x.title,'material-search',x.title,k==='geography'?'geo':k])):[]),
   ...groups().filter(x=>match(x.title,x.domain)).slice(0,5).map(x=>['Topic',x.title,'focus-topic',x.id]),
   ...microList().filter(x=>match(x.title,x.papers)).slice(0,8).map(x=>['Microtopic',x.title,'read-micro',x.id]),
   ...noteList().filter(x=>match(x.title,x.l1,x.l2,x.l3)).slice(0,5).map(x=>['Note',x.title,'read-note',x.id]),
   ...[...fileState[project],...(project==='upsc'?library:[]),...Object.values(records('files')).filter(f=>f.origin==='Web link')].filter(x=>!records('files')[x.id]?.hidden&&match(records('files')[x.id]?.title,x.title,x.name,x.tags)).slice(0,5).map(x=>['File or link',records('files')[x.id]?.title||x.title||x.name,'search-file',records('files')[x.id]?.title||x.title||x.name]),
   ...listRecords('tasks').filter(x=>match(x.title,x.body)).slice(0,4).map(x=>['Study task',x.title,'edit','tasks',x.id]),
   ...listRecords('mocks').filter(x=>match(x.title,x.errors)).slice(0,3).map(x=>['Mock test',x.title,'read-record',x.id,'mocks']),
   ...listRecords('answers').filter(x=>match(x.title,x.body)).slice(0,3).map(x=>['Answer',x.title,'read-record',x.id,'answers']),
   ...mergedList('questions',project==='upsc'?SEED.pyq.questions:[]).filter(x=>match(x.title,x.tags,x.analysis,x.matches)).slice(0,6).map(x=>['Past question',x.title,'read-record',x.id,'questions']),
   ...(project==='upsc'?atlasPlaces().filter(x=>match(x.title,x.region,x.body)).slice(0,5).map(x=>['Atlas location',x.title,'search-place',x.id]):[])
 ];
 result.innerHTML=pool.map(([heading,label,action,key,sub])=>'<button type="button"'+attrs(action,key,sub)+'><strong>'+e(label)+'</strong><small>'+heading+'</small></button>').join('')||'<p class="summary">No matching results.</p>';
}
function quickAdd(){
 const choices=[['Study task','tasks','calendar'],['Note','notes','notes'],['Syllabus topic','topics','book'],['Mock test','mocks','test'],['Past question','questions','question']];
 if(project==='upsc')choices.splice(2,0,['Answer','answers','pen']);
 modal('Quick add','<div class="jump-list">'+choices.map(([label,type,glyph])=>btn(label,'edit',type,{glyph})).join('')+'</div>');
}
function setFilter(key,value) {
 if(key==='category'&&value!=='Cities') delete filters.country;
 if(key==='quizQuestion'){selectedQuiz=value;quizSelection=null;render();return;}
 if (key==='tab'||key==='mode') {
   filters={[key]:value};
   selectedQuiz=null;quizSelection=null;selectedPlace=null;
 } else {
   filters[key]=value;
   if(key!=='page') filters.page=0;
 }
 render();
}
const actions={
 'material-map':(key)=>navTo('atlas',project,{q:key}),
 'material-quiz':()=>navTo('atlas',project,{tab:'practice'}),
 'material-search':(key,sub)=>{closeModal();navTo('materials',project,{q:key,tab:sub});},
 nav:(key)=>navTo(key),project:(key)=>navTo('overview',key),
 'open-paper':(key)=>navTo('syllabus',project,{paper:key}),
 'open-day':(key)=>navTo('planner',project,{date:key}),
 filter:(key,sub)=>setFilter(sub,key),page:(key)=>setFilter('page',key),
 expand:(key)=>{if(expanded.has(key))expanded.delete(key);else expanded.add(key);render();},
 edit:(type,key)=>edit(type,key),'new-micro':(key)=>edit('micros','',{group:key,papers:(groups().find(g=>g.id===key)?.micros[0]?.papers??[])}),
 'new-note':(key)=>edit('notes','',{topic:key}),'new-current':()=>edit('notes','',{kind:'Current affairs',paper:'Current affairs'}),
 'read-note':readNote,'read-micro':readMicro,'read-record':(key,sub)=>readRecord(sub,key),
 'review-note':(key)=>noteReview(key,0),reschedule:(key)=>noteReview(key,7),
 'focus-topic':focusTopic,
 'find-pyq':(key)=>{closeModal();navTo('pyq',project,{q:key});},
 'practice-question':(key)=>{const q=record('questions',key);edit('answers','',{title:q.title,paper:q.paper,max:q.marks,topic:q.topic});},
 'toggle-micro':(key)=>{
   const obj=record('micros',key);
   save('micros',key,{...records('micros')[key],id:key,group:obj.group,status:obj.status==='done'?'not-started':'done',updated:new Date().toISOString()},'Microtopic updated');
 },
 'toggle-task':(key)=>{
   const task=record('tasks',key);
   save('tasks',key,{...task,done:!task.done,updated:new Date().toISOString()},task.done?'Task reopened':'Task completed');
 },
 'confirm-remove':removePreview,remove:removeRecord,
 'pick-place':(key)=>{selectedPlace=key;render();},
 'search-place':(key)=>{const place=record('locations',key);closeModal();navTo('atlas',project,{q:place.title});selectedPlace=key;render();},
 'search-file':(key)=>{closeModal();navTo('notes',project,{tab:'files',q:key});},
 'next-quiz':(key)=>{const list=quizItems();selectedQuiz=list[(list.findIndex(q=>q.id===key)+1)%list.length]?.id;quizSelection=null;render();},
 'answer-quiz':(key,answer)=>{
   const q=record('quiz',key);
   quizSelection=Number(answer);selectedQuiz=key;
   const entry=id();
   save('quizLog',entry,{id:entry,date:today(),question:key,selected:quizSelection,correct:quizSelection===q.answer},'');
 },
 'download-upload':async (key)=>{try{await browserStorage.download(project,key);}catch(error){showToast(error.message);}},
 upload:()=>$('upload-input')?.click(),close:closeModal,reload:fetchWorkspace,'retry-save':flush
};
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-action]');
 if(!trigger)return;
 const {action,key,sub}=trigger.dataset;
 if(actions[action])actions[action](key,sub);
});
document.addEventListener('input',event=>{
 const target=event.target;
 if(target.id==='modal-search'){runSearch(target.value);return;}
 if(target.type!=='search'||!target.dataset.filter)return;
 filters[target.dataset.filter]=target.value;filters.page=0;
 render({key:target.dataset.filter,start:target.selectionStart,end:target.selectionEnd});
});
document.addEventListener('change',event=>{
 const target=event.target;
 if(target.id==='upload-input'){void uploadFiles(target.files);target.value='';return;}
 if(target.dataset.filter&&target.type!=='search')setFilter(target.dataset.filter,target.value);
});
document.addEventListener('submit',submitEditor);
document.addEventListener('keydown',event=>{
 if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();globalSearch();}
});
$('menu').innerHTML=icon('menu');
$('menu').addEventListener('click',()=>{
 const open=$('sidebar').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open));
});
$('global-search').firstElementChild.innerHTML=icon('search');
$('global-search').addEventListener('click',globalSearch);
$('quick-add').innerHTML=icon('plus')+'Quick add';
$('quick-add').addEventListener('click',quickAdd);
window.addEventListener('beforeunload',event=>{if(pending.length){event.preventDefault();event.returnValue='';}});
window.addEventListener('popstate',()=>{const [p,v]=fromHash();navTo(v,p);});
[project,view]=fromHash();
render();
void fetchWorkspace();
