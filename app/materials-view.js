function materialsView() {
 const data=SEED.materials;
 const tabs=[['charts','Charts & flows'],['tables','Reference tables'],['geo','Geography notes'],['profiles','Country profiles'],['cities','City ordering']];
 if(SEED.studyContext) tabs.push(['method','My study method']);
 const mode=filters.tab??'charts';
 const query=filters.q??'';
 const linkFiles=btn('Open source files','search-file','',{cls:'small'});
 let entries=[], content='';
 const tableHtml=(rows,heat=false)=>{
   const [head=[],...body]=rows;
   return '<div style="overflow:auto"><table class="material-table"><thead><tr>'+head.map(v=>'<th scope="col">'+e(v)+'</th>').join('')+'</tr></thead><tbody>'+body.map(row=>'<tr>'+row.map((v,i)=>{
     const shade=Number.isFinite(Number(v))&&i>0&&/^20\d\d$/.test(head[i]??'')?Math.min(.64,Number(v)*.022+.08):0;
     return '<td'+(heat&&shade?' style="background:rgba(78,139,220,'+shade+')"':'')+'>'+e(v)+'</td>';
   }).join('')+'</tr>').join('')+'</tbody></table></div>';
 };
 const details=(title,source,body)=>'<details class="panel material-item"><summary><strong>'+e(title)+'</strong><span class="muted">'+e(source)+'</span></summary>'+body+'</details>';
 if(mode==='cities'){
   const rows=data.cities.slice(1).filter(r=>includes(query,r));
   content='<section class="panel">'+panelHead('Major cities by direction',rows.length+' countries',btn('Open map practice','material-quiz',null,{cls:'small'}))+tableHtml([data.cities[0],...rows])+'</section>';
 }else if(mode==='profiles'){
   entries=data.profiles.filter(x=>includes(query,x.title,x.region,x.sub,x.capital,x.topics,x.code));
   const pg=paged(entries,18);
   content='<div class="stack">'+pg.items.map(x=>details(x.title,[x.region,x.sub].filter(Boolean).join(' · '),
    tableHtml([['Capital','Country code','Land borders (ISO codes)','Study topics'],[x.capital||'—',x.code,x.borders.join(', ')||'—',x.topics||'—']])+
    '<div class="modal-actions">'+btn('Find on map','material-map',x.title,{cls:'small'})+'</div>')).join('')+'</div>'+pg.controls;
 }else if(mode==='geo'){
   entries=data.geography.filter(x=>includes(query,x.title,x.sections));
   content='<div class="stack">'+entries.map(x=>details(x.title,x.source,x.sections.filter(([t,p])=>includes(query,x.title,t,p)).map(([t,p])=>'<section class="material-note"><h3>'+e(t)+'</h3>'+p.map(line=>'<p>'+e(line)+'</p>').join('')+'</section>').join(''))).join('')+'</div>';
 }else if(mode==='method'&&SEED.studyContext){
   entries=SEED.studyContext.filter(x=>includes(query,x.title,x.points));
   content='<div class="stack">'+entries.map(x=>'<section class="panel">'+panelHead(x.title,'From your Master Context')+'<ul>'+x.points.map(p=>'<li>'+e(p)+'</li>').join('')+'</ul></section>').join('')+'</div>';
 }else{
   const charts=mode==='charts';
   entries=(charts?data.charts:data.tables).filter(x=>includes(query,x.title,x.source,x.rows));
   const pg=paged(entries,charts?5:14);
   const map=(x)=>details(x.title,x.source+' · '+Math.max(0,x.rows.length-1)+' rows',tableHtml(x.rows,charts));
   content='<div class="stack">'+pg.items.map(map).join('')+'</div>'+pg.controls;
   if(charts){
     const labels=data.chartLabels.filter(x=>includes(query,x));
     if(labels.length)content+='<details class="panel material-item"><summary><strong>Original chart index</strong><span class="muted">From the chart companion</span></summary><ul>'+labels.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul>'+(!browserStorage?linkFiles:'')+'</details>';
   }
 }
 return pageHead('Study materials','Search extracted UPSC charts, tables, geography notes and atlas references.', !browserStorage?linkFiles:'')+
 tabstrip(tabs,mode,'tab')+'<div class="filters">'+textField('q','Search this collection…',query)+'</div>'+
 (mode==='cities'?'':'<p class="summary">'+entries.length+' matching records</p>')+
 (content||empty('No matching records','Try another search.'))+
 '<p class="summary" style="margin-top:14px">Source classifications, year ranges, and historical figures follow the supplied study material.</p>';
}
